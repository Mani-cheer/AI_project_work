# Smart Study Notes Generator

A web application that transforms rough and scattered study notes into organized, well-structured study material using Google's Gemini API.

## Features

✨ **Key Features:**
- Transform rough notes into organized study material
- Automatically categorize content by topic
- Highlight key concepts with emphasis
- User-friendly, responsive web interface
- Real-time processing with loading indicators
- Copy generated notes to clipboard
- Error handling and validation

## Project Structure

```
smart-study-notes/
├── backend/
│   ├── app.py                 # Flask application
│   ├── requirements.txt       # Python dependencies
│   └── .env                   # Environment variables (API keys)
├── frontend/
│   ├── index.html            # Main HTML page
│   ├── css/
│   │   └── style.css         # Styling
│   └── js/
│       └── script.js         # Frontend logic
└── README.md                 # This file
```

## Prerequisites

- Python 3.8+
- A modern web browser
- Google API Key (free tier available)

## Setup Instructions

### 1. Get Google API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy your API key

### 2. Backend Setup

#### Step 1: Install Python Dependencies

```bash
cd smart-study-notes/backend
pip install -r requirements.txt
```

#### Step 2: Configure Environment Variables

Edit the `.env` file in the `backend` folder:

```
GOOGLE_API_KEY=your_actual_api_key_here
```

Replace `your_actual_api_key_here` with your actual Google API key.

#### Step 3: Run the Flask Server

```bash
python app.py
```

You should see output like:
```
 * Running on http://127.0.0.1:5000
```

**Keep this terminal open** - it's your backend server.

### 3. Frontend Setup

#### Step 1: Open Frontend in Browser

Simply open the HTML file in your browser:

**Option A:** Navigate to the `frontend` folder and double-click `index.html`

**Option B:** Use a local web server (recommended)
```bash
cd frontend
# Using Python 3
python -m http.server 8000
# Then visit: http://localhost:8000
```

## How to Use

1. **Start Backend:** Open terminal in `backend` folder and run `python app.py`
2. **Open Frontend:** Open `index.html` in your browser
3. **Enter Notes:** Paste or type your rough study notes in the left panel
4. **Generate:** Click "Generate Study Notes" button
5. **View Results:** Organized notes appear on the right panel
6. **Copy:** Click "Copy to Clipboard" to copy the results

## Example Input

```
photosynthesis is process in plants. Uses sunlight. CO2 from air. 
Makes glucose. Releases oxygen. Happens in leaves. 
Chloroplast - important organelle. Chlorophyll captures light.
Light dependent and light independent reactions.
Calvin cycle is important.
```

## Example Output

```
📚 Photosynthesis Overview

**Photosynthesis** is a biological process that occurs in plants. It utilizes sunlight 
to convert carbon dioxide from the air and water into glucose (sugar) while releasing 
oxygen as a byproduct.

🔬 Key Components

**Chloroplast**: The organelle where photosynthesis takes place in plant cells...

**Chlorophyll**: The pigment that captures light energy and gives plants their green color...

⚡ Types of Reactions

**Light-Dependent Reactions**: These occur in the thylakoid membranes and require light...

**Calvin Cycle (Light-Independent Reactions)**: This cycle occurs in the stroma...
```

## API Endpoints

### POST `/generate-notes`
Generates organized study notes from rough input.

**Request:**
```json
{
  "notes": "Your rough study notes here..."
}
```

**Response:**
```json
{
  "success": true,
  "result": "Generated organized notes..."
}
```

**Error Response:**
```json
{
  "error": "Error message describing what went wrong"
}
```

### GET `/health`
Health check endpoint to verify the server is running.

**Response:**
```json
{
  "status": "API is running"
}
```

## Technology Stack

- **Backend:** Flask (Python web framework)
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **API:** Google Generative AI (Gemini)
- **Libraries:**
  - Flask: Web server
  - Flask-CORS: Cross-origin requests
  - google-generativeai: Google API integration
  - python-dotenv: Environment variable management

## Troubleshooting

### Issue: "Backend server not running"
**Solution:** Make sure to start the Flask server in the `backend` folder with `python app.py`

### Issue: "GOOGLE_API_KEY not found"
**Solution:** Ensure you've created and populated the `.env` file with your actual API key

### Issue: CORS Error (Cross-Origin)
**Solution:** The backend already has CORS enabled. Make sure the frontend is accessing `http://localhost:5000`

### Issue: API Key Invalid
**Solution:** Double-check your API key in the `.env` file. Get a new one from [Google AI Studio](https://aistudio.google.com/app/apikey)

## Future Enhancements

- [ ] Add note export to PDF
- [ ] Support multiple file uploads
- [ ] Add note history/save feature
- [ ] Support multiple languages
- [ ] Add quiz generation from notes
- [ ] Add dark mode
- [ ] Database integration for saving notes

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please check:
1. The troubleshooting section above
2. Flask/Python error messages in the terminal
3. Browser console (F12 → Console tab)

## Notes

- The application processes notes in real-time
- Large notes may take a few seconds to process
- API usage is subject to Google's rate limits
- Keep your API key private and never commit `.env` to version control
