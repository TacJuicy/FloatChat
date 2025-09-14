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

df = pd.read_csv('argo_dummy_data.csv')

def run_pandas_query(query: str):
    query = query.strip("`")  # remove stray backticks
    return eval(query, {"df": df})


tools = [
    Tool(
        name="run_pandas_query",
        func=run_pandas_query,
        description="Run a pandas query on the dataframe `df`. Input should be a valid Python expression using pandas."
    )
]

def run_plot(code: str):
        """
        Execute plotting code (assumes df, sns, plt are available in module scope).
        Saves the current figure to plots/plot_<uuid>.png and returns {'image_path': path}
        On error returns {'error': '...'}.
        WARNING: no sandboxing or checks — prototype only.
        """
        try:
            # execution environment: allow df, sns, plt, np, pd
            env = {"df": df, "sns": sns, "plt": plt, "np": np, "pd": pd}
            # run the snippet
            exec(code, env)  

            # save the current figure
            fig = plt.gcf()
            os.makedirs("plots", exist_ok=True)
            filename = f"plots/plot_{uuid.uuid4().hex[:8]}.png"
            fig.savefig(filename, bbox_inches="tight")
            plt.close(fig)
            return {"image_path": filename}
        except Exception as e:
            return {"error": f"{type(e).__name__}: {e}"}


tools = [
    Tool(
        name="run_plot",
        func=run_plot,
        description="Execute seaborn/matplotlib plotting code snippets (using df, sns, plt). Returns {'image_path':...} or {'error':...}."
    )
]

from langchain.prompts import PromptTemplate

# def make_plotting_prompt(columns_str: str) -> PromptTemplate:
#     template = """You are an assistant that writes seaborn/matplotlib plotting code to visualize a pandas DataFrame.
#     Assume seaborn is available as `sns` and matplotlib.pyplot as `plt`. numpy as `np`, pandas as `pd`.
#     You have access to the following tools:

#     {tools}

#     The dataframe has the following columns: {columns_str}

#     IMPORTANT instructions for the agent:
#     - When you create a visualization choose the best plot type (barplot, histogram, scatter, boxplot, heatmap, lineplot, pairplot, etc.).
#     - Produce only the Python plotting code lines (no saving, no file I/O, no imports). Example valid code:
#         sns.countplot(data=df, x='column_name')
#         plt.title('Title')
#         plt.tight_layout()
#     - Do not call plt.show() — the tool `run_plot` will execute and save the figure.
#     - When mentioning tools in plain text, use their names; the available tool names are: {tool_names}.
#     - Use the variable `agent_scratchpad` to store intermediate reasoning / thoughts.

#     The flow should follow this format:

#     Question: the user's question
#     Thought: <short reasoning about what plot is appropriate>
#     Action: run_plot
#     Action Input: <the seaborn/matplotlib code to run>
#     Observation: <what run_plot returns, e.g., {{'image_path': 'plots/plot_xxx.png'}}>   # <<-- note doubled {{ }}
#     ... (this can repeat for multiple plots)
#     Thought: <final reasoning — append to agent_scratchpad>
#     Final Answer: A short summary of the visualization and the path to the saved image.

#     Begin!
#     """

#     prompt = PromptTemplate(
#         template=template,
#         input_variables=["columns_str", "tools", "tool_names", "agent_scratchpad"]
#     )

#     return prompt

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

result = agent_executor.invoke({"input": "What is the count of total number of eid?"})
print("Final Answer:", result["output"])
