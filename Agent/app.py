# streamlit_show_agent.py (updated)
import streamlit as st
import importlib.util
import importlib
import sys
import os
import time
import glob
from types import ModuleType
from typing import Optional

st.set_page_config(page_title="Show Agent Plot (local agent module)", layout="wide")
st.title("Streamlit bridge — show your agent's saved plot")

st.markdown(
    """
    This app expects your agent code in a Python file (e.g. `admin_agent.py`) in the same folder.
    The agent file should define `agent_executor` (as in your notebook) and the `run_plot` tool
    that saves PNGs to a `plots/` directory. The UI will call `agent_executor.invoke({"input": <query>})`
    and then display the newest PNG from `plots/`. If your `run_plot` returns a `summary`, the app
    will also show that summary next to the image.
    """
)

agent_path = st.text_input("Path to your agent Python file", value="./agent_executor.py")
csv_path = st.text_input("Path to the CSV your agent reads (if applicable)", value="./argo_dummy_data.csv")
query = st.text_input("Query to send to the agent", placeholder="e.g. What is the count of total number of eid?")
run = st.button("Run agent and show plot")

# helper
def import_module_from_path(path: str) -> Optional[ModuleType]:
    """Dynamically import module from file path and return module object (or None on failure)."""
    if not os.path.exists(path):
        st.error(f"Agent file not found: {path}")
        return None
    module_name = os.path.splitext(os.path.basename(path))[0]
    try:
        # If module already loaded, reload it so changes are picked up
        if module_name in sys.modules:
            del sys.modules[module_name]
        spec = importlib.util.spec_from_file_location(module_name, path)
        module = importlib.util.module_from_spec(spec)
        sys.modules[module_name] = module
        spec.loader.exec_module(module)
        return module
    except Exception as e:
        st.error(f"Failed to import agent module: {type(e).__name__}: {e}")
        return None

def find_newest_png(search_dirs=("plots", "."), recursive=False, timeout_sec=10, wait_interval=0.2):
    """Return path to newest PNG under given dirs. Optionally wait for up to timeout_sec for a PNG to appear."""
    deadline = time.time() + timeout_sec
    while time.time() < deadline:
        pngs = []
        for d in search_dirs:
            if recursive:
                pngs.extend(glob.glob(os.path.join(d, "**", "*.png"), recursive=True))
            else:
                pngs.extend(glob.glob(os.path.join(d, "*.png")))
        if pngs:
            newest = max(pngs, key=os.path.getmtime)
            return newest
        time.sleep(wait_interval)
    return None

def try_extract_summary_from_result(result, mod):
    """
    Look for a summary in multiple places:
      - mod._last_tool_return (captured tool return if wrapper used)
      - result (dict) -> 'output' or top-level keys
    Returns tuple (image_path or None, summary or None)
    """
    image_path = None
    summary = None

    # 1) check mod._last_tool_return (useful if run_plot was wrapped to capture return)
    last_ret = getattr(mod, "_last_tool_return", None)
    if isinstance(last_ret, dict):
        image_path = last_ret.get("image_path") or image_path
        summary = last_ret.get("summary") or summary
        # if tool returned a nested structure, try to find summary deeper
        # (keeps logic flexible)
        for v in last_ret.values():
            if isinstance(v, dict):
                image_path = image_path or v.get("image_path")
                summary = summary or v.get("summary")

    # 2) check result dict (common LangChain shape: {'output': {...}} or direct dict)
    if isinstance(result, dict):
        candidate = result.get("output", result)
        if isinstance(candidate, dict):
            image_path = image_path or candidate.get("image_path")
            summary = summary or candidate.get("summary")
            # sometimes summary inside candidate['observation'] or similar
            if summary is None:
                for k in ("observation", "obsv", "tool_result"):
                    if k in candidate and isinstance(candidate[k], dict):
                        summary = summary or candidate[k].get("summary")
                        image_path = image_path or candidate[k].get("image_path")
        elif isinstance(candidate, str):
            # if output is text, try to see if it contains a png path (best-effort)
            parts = candidate.replace(",", " ").split()
            for p in parts:
                if p.endswith(".png") and os.path.exists(p):
                    image_path = image_path or p

        # also check top-level keys
        image_path = image_path or result.get("image_path")
        summary = summary or result.get("summary")

    return image_path, summary

if run:
    if not query:
        st.warning("Enter a query first.")
    else:
        st.info(f"Importing agent from: {agent_path}")
        mod = import_module_from_path(agent_path)
        if mod is None:
            st.stop()

        # Optional: if your agent expects certain global variables (e.g., df path),
        # set them on the module before invoking. We don't change any agent code.
        # Set environment vars too if your agent reads os.environ.
        os.environ["AGENT_CSV_PATH"] = csv_path
        os.environ["AGENT_QUERY"] = query

        # If your agent created an `agent_executor` variable (as in your pasted code),
        # we call it. This does NOT change your agent logic or tools.
        if not hasattr(mod, "agent_executor"):
            st.error("The agent module does not define `agent_executor`. Make sure your file creates `agent_executor` as in your notebook.")
            st.stop()

        st.info("Invoking agent_executor.invoke(...) with your query — this will run your agent code as-is.")
        try:
            # The agent might print to stdout or use internal state; call the same API you used in notebook
            result = mod.agent_executor.invoke({"input": query})
            st.success("Agent invoked — got a result object.")
            # Show textual output (if any)
            st.subheader("Agent textual output / result")
            try:
                st.code(result.get("output") if isinstance(result, dict) else str(result))
            except Exception:
                st.write(result)
        except Exception as e:
            st.error(f"Agent invocation raised an exception: {type(e).__name__}: {e}")
            st.stop()

        # First attempt: extract image_path & summary from result or captured tool return
        image_path, summary = try_extract_summary_from_result(result, mod)

        # If we got an image path from the agent return, show it and the summary (if present)
        if image_path and os.path.exists(image_path):
            st.subheader("Visualization image (from agent result)")
            st.write(f"Image path: `{image_path}`")
            st.image(image_path, use_column_width=True)
            if summary:
                st.subheader("Image summary")
                st.markdown(summary)
        else:
            # Give the agent a short moment to save the PNG (if it writes asynchronously)
            st.info("Looking for PNG in 'plots/' (and current dir). If your agent saved an image, it will be displayed here.")
            png_path = find_newest_png(search_dirs=("plots", "."), recursive=True, timeout_sec=8)

            # If we found a PNG, display it. If the agent returned a summary earlier, show it too.
            if png_path:
                st.subheader("Visualization image (from your agent)")
                st.write(f"Image path: `{png_path}`")
                st.image(png_path, use_column_width=True)

                # If agent returned summary in result separately, show it. Otherwise try to read sidecar .txt
                if summary:
                    st.subheader("Image summary")
                    st.markdown(summary)
                else:
                    # try reading <same-base>.txt next to the PNG
                    summary_path = os.path.splitext(png_path)[0] + ".txt"
                    if os.path.exists(summary_path):
                        try:
                            with open(summary_path, "r", encoding="utf-8") as fh:
                                s = fh.read().strip()
                            if s:
                                st.subheader("Image summary")
                                st.markdown(s)
                        except Exception:
                            pass
            else:
                st.warning("No PNG found in 'plots/' or project directory after invoking the agent.")
                st.info("If your agent saves to a different folder, update the search_dirs in the app or ensure it wrote a .png into plots/")

st.markdown("---")
st.markdown(
    "Notes:\n"
    "- This app **does not** modify your agent code. It imports your file and calls the `agent_executor` object defined there.\n"
    "- Make sure your agent module: defines `agent_executor` in global scope, and that `run_plot` saves PNGs to `plots/` or returns `{'image_path':..., 'summary':...}`.\n"
    "- If your agent code expects to run only inside a notebook (uses notebook-only APIs), adapt it into a plain .py file exposing `agent_executor` (you can paste the same code into a .py file with no other changes).\n"
)
