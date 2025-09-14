import pandas as pd
import ollama
import datetime

CSV_PATH = "./week1.csv"
MODEL = "qwen3:4b"
# The output is now a Markdown file, ready for PDF conversion
OUTPUT_FILE = "report.md" 

def get_ai_summary(df, csv_path, model=MODEL):
    """Generates the core bullet-point summary from the Ollama model."""
    columns = df.columns.tolist()
    num_rows = len(df)
    missing_stats = df.isnull().sum().to_dict()

    prompt = f"""
    You are an expert oceanographic data analyst. Your task is to provide a bullet-point summary for a report.
    Analyze the provided dataset metadata:
    - File: {csv_path}
    - Rows: {num_rows}
    - Columns: {columns}
    - Missing values per column: {missing_stats}

    Generate ONLY the key findings based on the following tasks, formatted as a clean bulleted list using '*'. Do NOT add any titles, headers, or introductory sentences. Your response must start directly with the first bullet point.
    
    Tasks:
    1. Give a concise dataset overview (size, time range if dates exist, data quality).
    2. Detect and comment on ocean parameters (temperature, salinity, depth, oxygen, pH, chlorophyll).
    3. Summarize water conditions (warm/cold, deep/shallow, coastal/open ocean).
    4. If geographic columns (lat/lon) exist, summarize location coverage.
    """
    try:
        response = ollama.chat(
            model=model,
            messages=[{"role": "user", "content": prompt}]
        )
        return response["message"]["content"]
    except Exception as e:
        return f"❌ Ollama error: {e}"

def format_report_as_markdown(bullets, df, csv_path, model):
    """Takes the AI's bullets and formats them into a full Markdown report."""
    
    # --- 1. Header ---
    title = "# 🌊 Oceanographic Data Analysis Report"
    subtitle = f"### Analysis of `{csv_path}` using `{model}`"
    
    # --- 2. Metadata Table ---
    snapshot_header = "## 📊 Dataset Snapshot"
    table_header = "| Metric          | Details                             |"
    table_separator = "|-----------------|-------------------------------------|"
    rows_line = f"| **Total Rows** | `{len(df)}`                         |"
    cols_line = f"| **Columns** | `{', '.join(df.columns)}`  |"
    
    # Format missing values cleanly for the table
    missing_values = df.isnull().sum()
    missing_report = ", ".join([f"`{col}`: {count}" for col, count in missing_values.items() if count > 0])
    if not missing_report:
        missing_report = "None"
    missing_line = f"| **Missing Data** | {missing_report}                    |"

    metadata_table = "\n".join([table_header, table_separator, rows_line, cols_line, missing_line])

    # --- 3. AI Findings ---
    findings_header = "## 🤖 AI-Generated Key Findings"
    
    # --- 4. Footer ---
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S IST")
    footer = f"\n---\n*Report generated on {timestamp}*"
    
    # --- 5. Assemble the report ---
    full_report_md = "\n\n".join([
        title,
        subtitle,
        snapshot_header,
        metadata_table,
        findings_header,
        bullets,
        footer
    ])
    
    return full_report_md

if __name__ == "__main__":
    print(f"🔍 Analyzing {CSV_PATH} with {MODEL}...")
    
    try:
        dataframe = pd.read_csv(CSV_PATH)
    except Exception as e:
        print(f"❌ Critical Error: Could not read CSV file. {e}")
        exit()

    # Get the raw bullet points from the AI
    ai_bullets = get_ai_summary(dataframe, CSV_PATH, model=MODEL)

    # Filter out any extra chatter from the AI, just in case
    report_lines = ai_bullets.strip().split('\n')
    clean_bullets = "\n".join([line for line in report_lines if line.strip().startswith(('*', '-'))])

    if not clean_bullets:
        print(f"\n⚠️ Warning: AI did not return a valid bulleted list. Cannot generate report.")
        print(f"Raw AI Output:\n{ai_bullets}")
    else:
        # Format the final report using our new Markdown function
        final_report = format_report_as_markdown(clean_bullets, dataframe, CSV_PATH, MODEL)

        # Save the beautiful Markdown report
        try:
            with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
                f.write(final_report)
            print(f"\n✅ Stunning Markdown report saved to `{OUTPUT_FILE}`.")
            print("To convert to PDF, try a tool like Pandoc: `pandoc report.md -o report.pdf`")
        except Exception as e:
            print(f"❌ Error saving report: {e}")