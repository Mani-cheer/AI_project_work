# 🚀 Motivational Productivity Coach - Application Guide

A simple AI-powered productivity coach that helps break down your goals into actionable steps with motivation and weekly planning.

## Features

✨ **Goal Analysis** - Input any goal you want to achieve

🎯 **Action Steps** - Get 5-7 small, achievable steps to reach your goal

⏱️ **Time Estimates** - Know how long each step will take

💪 **Motivation** - Receive personalized motivation tips

📅 **Weekly Plan** - Get a day-by-day action plan for the week

## Setup Instructions

### Step 1: Get Your Google API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click on "Create API Key"
3. Select "Create API key in new project" or use an existing project
4. Copy your API key

### Step 2: Configure the Application

1. Open `script.js` in a text editor
2. Find this line at the top:
   ```javascript
   const API_KEY = 'YOUR_GOOGLE_API_KEY_HERE';
   ```
3. Replace `YOUR_GOOGLE_API_KEY_HERE` with your actual API key:
   ```javascript
   const API_KEY = 'AIzaSy...your_actual_key...';
   ```
4. Save the file

### Step 3: Run the Application

**Option A: Using Python (Recommended)**
```bash
# Python 3.x
python -m http.server 8000

# Python 2.x
python -m SimpleHTTPServer 8000
```

Then open your browser and go to: `http://localhost:8000`

**Option B: Using Node.js**
```bash
# Install http-server globally
npm install -g http-server

# Run the server
http-server
```

**Option C: Direct File Access**
- Simply open `index.html` in your web browser (Note: This may not work due to CORS restrictions)

## How to Use

1. **Enter Your Goal**: Type or paste your goal in the textarea
   - Example: "Learn React and build a portfolio project"
   - Example: "Complete a 5K run in 3 months"
   - Example: "Launch my side business"

2. **Click "Get My Action Plan"**: The AI will analyze your goal

3. **Review Your Plan**: You'll receive:
   - Actionable steps with time estimates
   - Motivation tips to keep you inspired
   - Week-by-week action plan
   - Encouraging closing message

4. **Take Action**: Start with Step 1 and follow the weekly plan!

## File Structure

```
.
├── index.html      # Main HTML UI
├── style.css       # Styling and responsive design
├── script.js       # JavaScript logic and API integration
└── README.md       # This file
```

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **API**: Google Generative AI (Gemini model)
- **Architecture**: Client-side SPA (Single Page Application)

## Customization

### Change the AI Model
In `script.js`, update the API endpoint:
```javascript
const API_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
```

Available models:
- `gemini-1.5-flash` (Fastest, recommended for this app)
- `gemini-1.5-pro` (Most capable)
- `gemini-2.0-flash` (Latest)

### Modify the Prompt
Edit the `generateActionPlan()` function in `script.js` to change how the AI responds.

## Troubleshooting

### Error: "Invalid API key"
- Check your API key is correctly copied in `script.js`
- Ensure the API is enabled in your Google Cloud project
- Visit [Google AI Studio](https://makersuite.google.com/app/apikey) to verify

### Error: "CORS Error"
- Make sure you're running the application through a local server (not direct file access)
- The CORS issue means you need `http://localhost:PORT`, not `file://...`

### Error: "API quota exceeded"
- Check your API usage at [Google AI Studio Dashboard](https://makersuite.google.com/app/apikey)
- Free tier has limited requests

### No Results Showing
- Check browser console (F12 → Console tab) for error messages
- Ensure your internet connection is working
- The API call may be taking longer than expected

## Security Note

⚠️ **Important**: This application exposes your API key in client-side code. This is suitable for:
- Personal/hobby projects
- Development environments
- Learning purposes

For production applications, consider:
- Creating a backend proxy server
- Using API key restrictions (HTTP referrer, IP address)
- Implementing rate limiting
- Using environment variables on the server side

## Example Goals to Try

1. "Learn web development and get my first freelance job"
2. "Write and publish a book this year"
3. "Run a marathon"
4. "Launch an online course"
5. "Build a mobile app and launch on app store"
6. "Improve my Spanish fluency to intermediate level"
7. "Start and scale a profitable side business"

## Support

If you encounter issues:

1. Check the browser console (F12 → Console)
2. Verify your API key is valid
3. Ensure you have internet connectivity
4. Try clearing browser cache and reloading

---

**Made with ❤️ using Google Generative AI**

Happy goal-setting! Remember: Every big achievement starts with small, consistent steps. 🎯
