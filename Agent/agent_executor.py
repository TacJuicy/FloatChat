from langchain_core.tools import tool
from langchain.agents import create_react_agent, AgentExecutor
from langchain_huggingface import ChatHuggingFace, HuggingFaceEndpoint
from langchain_ollama import ChatOllama
from langchain.prompts import PromptTemplate
from langchain_core.tools import StructuredTool, Tool
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np
import uuid
import os
import textwrap
from typing import Any, Dict
import re

df = pd.read_csv('argo_dummy_data.csv')

# Expose the last tool return so the UI can extract image_path and summary
_last_tool_return: Dict[str, Any] | None = None

def _detect_intended_plot(code: str) -> str:
    code_lower = code.lower()
    candidates = {
        "countplot": "count plot",
        "barplot": "bar plot",
        "histplot": "histogram",
        "displot": "distribution plot",
        "kdeplot": "density plot",
        "scatterplot": "scatter plot",
        "regplot": "scatter/fit plot",
        "lineplot": "line plot",
        "boxplot": "box plot",
        "violinplot": "violin plot",
        "heatmap": "heatmap",
        "pairplot": "pair plot",
        "jointplot": "joint plot",
    }
    for key, name in candidates.items():
        if f"sns.{key}" in code_lower or f"plt.{key}" in code_lower:
            return name
    return "plot"

def _summarize_axes(ax) -> str:
    # Basic labels
    title = (ax.get_title() or "").strip()
    xlabel = (ax.get_xlabel() or "").strip()
    ylabel = (ax.get_ylabel() or "").strip()

    # Legend entries
    legend = ax.get_legend()
    legend_labels = []
    if legend is not None and legend.get_texts():
        legend_labels = [t.get_text() for t in legend.get_texts() if t.get_text()]

    # Heuristics by artist type
    num_lines = len(ax.lines) if hasattr(ax, "lines") else 0
    num_scatter_pts = 0
    num_scatter_groups = 0
    for coll in getattr(ax, "collections", []):
        try:
            offsets = getattr(coll, "get_offsets", lambda: [])()
            if len(offsets) > 0:
                num_scatter_groups += 1
                num_scatter_pts += len(offsets)
        except Exception:
            pass

    # Bar containers (matplotlib >= 3.4)
    num_bar_groups = 0
    if hasattr(ax, "containers"):
        try:
            from matplotlib.container import BarContainer
            for c in ax.containers:
                if isinstance(c, BarContainer):
                    num_bar_groups += 1
        except Exception:
            # Fallback: infer from rectangles
            rects = [p for p in ax.patches if hasattr(p, "get_width") and hasattr(p, "get_height")]
            if rects:
                num_bar_groups = 1

    # Heatmap/imshow
    heatmap_shape = None
    for artist in list(getattr(ax, "images", [])) + list(getattr(ax, "collections", [])):
        try:
            arr = getattr(artist, "get_array", lambda: None)()
            if arr is not None and hasattr(arr, "shape"):
                heatmap_shape = tuple(arr.shape)
                break
        except Exception:
            pass

    pieces = []
    if title:
        pieces.append(title)

    # Choose the most plausible description
    if heatmap_shape:
        desc = "Heatmap"
        if xlabel or ylabel:
            desc += f" of {ylabel} vs {xlabel}".rstrip()
        desc += f" with shape {heatmap_shape}"
        pieces.append(desc)
    elif num_scatter_pts > 0:
        desc = f"Scatter plot with {num_scatter_pts} points"
        if num_scatter_groups > 1:
            desc += f" across {num_scatter_groups} groups"
        if xlabel or ylabel:
            desc += f" showing {ylabel} vs {xlabel}".rstrip()
        pieces.append(desc)
    elif num_lines > 0:
        desc = f"Line plot with {num_lines} series"
        if xlabel or ylabel:
            desc += f" showing {ylabel} over {xlabel}".rstrip()
        pieces.append(desc)
    elif num_bar_groups > 0:
        # Try to estimate categories from tick labels
        xticks = [t.get_text() for t in ax.get_xticklabels() if t.get_text()]
        num_cats = len(xticks)
        sample = ", ".join(xticks[:5]) if xticks else ""
        desc = "Bar plot"
        if num_cats:
            desc += f" across {num_cats} categories"
            if sample:
                desc += f" (e.g., {sample})"
        if xlabel or ylabel:
            desc += f" showing {ylabel} by {xlabel}".rstrip()
        pieces.append(desc)
    else:
        # Fallback generic description
        generic = "Visualization"
        if xlabel or ylabel:
            generic += f" of {ylabel} vs {xlabel}".rstrip()
        pieces.append(generic)

    if legend_labels:
        pieces.append("Legend: " + ", ".join(legend_labels))

    # Join into at most 2 sentences
    summary = ". ".join(pieces)
    return summary

def run_plot(code: str):
        """
        Execute plotting code (assumes df, sns, plt are available in module scope).
        Saves the current figure to plots/plot_<uuid>.png and returns
        {"image_path": path, "summary": summary}. Also writes a sidecar .txt
        containing the summary. On error returns {"error": '...'}.
        WARNING: no sandboxing or checks — prototype only.
        """
        global _last_tool_return
        try:
            # execution environment: allow df, sns, plt, np, pd
            env = {"df": df, "sns": sns, "plt": plt, "np": np, "pd": pd}
            # run the snippet
            exec(code, env)

            # save the current figure (only if there is plotted content)
            fig = plt.gcf()
            ax_tmp = plt.gca()
            has_content = False
            try:
                has_content = bool(getattr(ax_tmp, "lines", [])) or bool(getattr(ax_tmp, "collections", [])) or bool(getattr(ax_tmp, "patches", [])) or bool(getattr(ax_tmp, "images", []))
            except Exception:
                has_content = True  # if unsure, try to proceed

            if not has_content:
                plt.close(fig)
                err = {"error": "No plot was generated by the provided code."}
                _last_tool_return = err
                return err

            os.makedirs("plots", exist_ok=True)
            filename = f"plots/plot_{uuid.uuid4().hex[:8]}.png"
            fig.savefig(filename, bbox_inches="tight")

            # create a more descriptive summary from axes and, if needed, code
            try:
                ax = plt.gca()
                heuristic_summary = _summarize_axes(ax)
            except Exception:
                heuristic_summary = "Visualization"

            # Use LLM to produce a concise 3-4 line summary describing what was plotted,
            # which data was used, and how it was plotted. Fall back to heuristic on failure.
            try:
                intended = _detect_intended_plot(code)
                try:
                    columns_description = cols  # provided at module level
                except Exception:
                    columns_description = ", ".join([f"{c} ({t})" for c, t in zip(df.columns, df.dtypes)])

                prompt_text = textwrap.dedent(f"""
                You are a data visualization assistant. Write a clear 3-4 sentence summary of the plot just created.
                Include: 1) what the visualization shows, 2) which data fields are used, 3) how it is plotted (plot type and key encodings), and 4) any notable groupings or legends if present.
                Be specific and concise. Do not include code or file paths.

                Detected plot type: {intended}
                DataFrame columns: {columns_description}
                Auto-detected axes summary: {heuristic_summary}
                Plotting code:
                """
                ).strip() + "\n" + code

                llm_response = llm.invoke(prompt_text)
                summary = getattr(llm_response, "content", str(llm_response)).strip()
                # Sanitize and constrain the LLM output
                if summary:
                    summary = summary.replace("```", "").replace("`", "")
                    # Keep at most 4 sentences
                    parts = re.split(r'(?<=[\.!\?])\s+', summary)
                    summary = " ".join([s for s in parts if s][:4]).strip()
                    # Hard cap length
                    if len(summary) > 600:
                        cut = summary[:600]
                        summary = cut.rsplit(" ", 1)[0] + "..."
                if not summary:
                    summary = heuristic_summary if heuristic_summary else f"{intended.capitalize()} generated from the data"
            except Exception:
                # Fallback to heuristic summary
                summary = heuristic_summary

            # write sidecar summary next to PNG
            try:
                summary_path = os.path.splitext(filename)[0] + ".txt"
                with open(summary_path, "w", encoding="utf-8") as fh:
                    fh.write(summary)
            except Exception:
                # ignore sidecar write errors
                pass

            # close figure after saving and summarizing
            plt.close(fig)

            _last_tool_return = {"image_path": filename, "summary": summary}
            return _last_tool_return
        except Exception as e:
            err = {"error": f"{type(e).__name__}: {e}"}
            _last_tool_return = err
            return err


tools = [
    Tool(
        name="run_plot",
        func=run_plot,
        description="Execute seaborn/matplotlib plotting code snippets (using df, sns, plt). Returns {'image_path':...} or {'error':...}."
    )
]

def make_plotting_prompt(columns_str: str) -> PromptTemplate:
    """
    Returns a PromptTemplate already partialed with `columns_str` and an empty
    `agent_scratchpad` so you can pass it directly to create_react_agent(...)
    without getting missing-variable KeyError.
    """
    template = """You are an assistant that writes seaborn/matplotlib plotting code to visualize a pandas DataFrame.
    Assume seaborn is available as `sns` and matplotlib.pyplot as `plt`. numpy as `np`, pandas as `pd`.
    You have access to the following tools:

    {tools}

    The dataframe has the following columns: {columns_str}

    IMPORTANT instructions for the agent:
    - When you create a visualization choose the best plot type (barplot, histogram, scatter, boxplot, heatmap, lineplot, pairplot, etc.).
    - Produce only the Python plotting code lines (no saving, no file I/O, no imports). Example valid code:
        sns.countplot(data=df, x='column_name')
        plt.title('Title')
        plt.tight_layout()
    - Do not call plt.show() — the tool `run_plot` will execute and save the figure.
    - When mentioning tools in plain text, use their names; the available tool names are: {tool_names}.
    - Use the variable `agent_scratchpad` to store intermediate reasoning / thoughts. When the agent emits a "Thought:" line, append that content to `agent_scratchpad`.
    - ABSOLUTELY DO NOT CREATE MULTIPLE PLOTS FOR THE SAME QUESTION.
    Produce **at most one** Action: run_plot for each user query, unless the user explicitly asks for multiple visualizations.
    After the Observation from run_plot, immediately provide the Final Answer (a short summary and the image path).
    Do not repeat Action blocks.
    The flow should follow this format:

    Question: {input}
    Thought:{agent_scratchpad}
    Action: the action to take, should be one of [{tool_names}]
    Action Input: the input to the action
    Observation: the result of the action
    (this Thought/Action/Action Input/Observation can repeat 1 times)
    Final Answer: the final answer to the original input question
    Begin!
    """
   
    prompt = PromptTemplate(
        template=template,
        input_variables=["tools", "tool_names", "agent_scratchpad", "columns_str"],
    )
      
    return prompt.partial(columns_str=columns_str, agent_scratchpad="")

llm = ChatOllama(model="llama3", temperature=0)   # set temp=0 where supported

cols = ", ".join([f"{col} ({dtype})" for col, dtype in zip(df.columns, df.dtypes)])
prompt_for_agent = make_plotting_prompt(cols)


agent = create_react_agent(llm, tools, prompt_for_agent)

agent_executor = AgentExecutor(
    agent=agent,
    tools=tools,
    verbose=True,
    handle_parsing_errors=True,
    max_iterations=2# allow the agent to retry if parsing fails
)

result = agent_executor.invoke({"input": "Scatter plot of TEMP vs PSAL for one float cycle.?"})
print("Final Answer:", result["output"])