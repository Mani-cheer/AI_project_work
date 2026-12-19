from pathlib import Path

import streamlit as st
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI


PROJECT_ROOT = Path(__file__).resolve().parents[2]
load_dotenv(PROJECT_ROOT / ".env")


@st.cache_resource
def get_llm() -> ChatGoogleGenerativeAI:
    return ChatGoogleGenerativeAI(model="gemini-2.5-flash")


def analyze_report(report: str) -> tuple[str, str]:
    llm = get_llm()
    extraction_prompt = f"""
You are a medical data extraction assistant.
Extract each test value from the blood report and classify it as LOW, HIGH, or NORMAL
based only on the reference range provided in the report. Do not diagnose the patient.
Format each result as:
- Test name: value | Status: HIGH/LOW/NORMAL | Reference: range

Blood report:
{report}
"""
    extraction = llm.invoke(extraction_prompt).text

    advice_prompt = f"""
You are a clinical nutrition assistant familiar with Indian dietary habits.
Based on the extracted blood report, provide:
1. A short health summary in 2-3 lines.
2. A concise Indian diet plan with exactly two sections: "Foods to avoid" and
   "Foods to eat more". Include one physical activity recommendation.
Do not diagnose the patient or recommend starting, stopping, or changing medication.
Remind the reader to discuss results with a qualified healthcare professional.

Extracted blood report:
{extraction}
"""
    recommendations = llm.invoke(advice_prompt).text
    return extraction, recommendations


st.set_page_config(page_title="Blood Report Analysis", page_icon="🩺")
st.title("Blood Report Analysis")
st.write(
    "Paste a blood report or upload a `.txt` file to extract and review its results."
)
st.info(
    "This tool provides AI-generated information, not a medical diagnosis. "
    "Please verify results with a qualified healthcare professional. "
    "Submitted report text is sent to Google's Gemini API for analysis."
)

with st.form("blood_report_form"):
    uploaded_file = st.file_uploader("Upload a text report", type=["txt"])
    report_text = st.text_area(
        "Or paste the blood report here",
        height=250,
        placeholder="Paste the report text, including test values and reference ranges.",
    )
    submitted = st.form_submit_button("Analyze report")

if submitted:
    report = (
        uploaded_file.getvalue().decode("utf-8", errors="replace")
        if uploaded_file is not None
        else report_text
    )

    if not report.strip():
        st.warning("Paste report text or upload a non-empty .txt file.")
    else:
        try:
            with st.spinner("Analyzing the report with Gemini..."):
                extraction, recommendations = analyze_report(report)
            st.subheader("Extracted results")
            st.markdown(extraction)
            st.subheader("Summary and lifestyle guidance")
            st.markdown(recommendations)
        except Exception as exc:
            st.error(
                f"Analysis failed ({type(exc).__name__}). "
                "Check your GOOGLE_API_KEY in the project .env file and try again."
            )