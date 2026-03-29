# Quick Start Guide

## 5-Minute Setup

### Prerequisites
- Python 3.8 or higher installed
- Google API Key (free from https://aistudio.google.com/app/apikey)

---

## Step 1: Get Your Google API Key (2 minutes)

1. Go to https://aistudio.google.com/app/apikey
2. Click **"Create API Key"**
3. Copy the generated key

---

## Step 2: Set Up Backend (2 minutes)

### Windows PowerShell
```powershell
cd smart-study-notes\backend
pip install -r requirements.txt
```

### Edit `.env` file
Open `backend\.env` and replace:
```
GOOGLE_API_KEY=your_actual_api_key_here
```

With your actual API key from Step 1.

### Start Flask Server
```powershell
python app.py
```

✅ You should see: `Running on http://127.0.0.1:5000`

---

## Step 3: Open Frontend (1 minute)

Open `frontend\index.html` in your web browser.

---

## Step 4: Start Using!

1. Type your rough notes in the left box
2. Click **"Generate Study Notes"** button
3. View organized notes on the right
4. Click **"Copy to Clipboard"** to copy results

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Backend server not running" | Make sure Flask server is running (Step 2) |
| API key error | Check `.env` file has correct API key |
| Notes not generating | Check browser's developer console (F12) for errors |
| Page won't load | Make sure you opened the file in a browser |

---

## Project Structure

```
smart-study-notes/
├── backend/
│   ├── app.py              ← Main Flask app
│   ├── requirements.txt    ← Python packages
│   └── .env               ← Your API key goes here
├── frontend/
│   ├── index.html         ← Main page
│   ├── css/style.css      ← Styling
│   └── js/script.js       ← JavaScript logic
└── README.md              ← Detailed documentation
```

---

## Next Steps

- Explore the full README.md for advanced features
- Check the example output in README.md
- Customize CSS in `frontend/css/style.css`
- Modify the prompt in `backend/app.py` line 35-42

---

**Happy studying! 📚**
