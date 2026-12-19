# LLM Exec

A collection of LLM workflows, including a Streamlit app for blood report analysis.

## Run the blood report app

From the project root, install dependencies and start the app:

```powershell
uv sync
uv run streamlit run blood_analysis/streamlit_app/app.py
```

Set your Google API key in a `.env` file in the project root:

```env
GOOGLE_API_KEY=your_api_key
```

Open the local URL printed by Streamlit. The app accepts pasted report text or a `.txt` upload and displays AI-generated results. This is informational only, not a medical diagnosis.

Do not commit your `.env` file or API key.
