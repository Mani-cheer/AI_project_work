from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import google.generativeai as genai
import os
from dotenv import load_dotenv
import ssl

# Disable SSL verification (temporary - for testing only)
ssl._create_default_https_context = ssl._create_unverified_context
# Load environment variables
load_dotenv()

# Set up Flask to serve frontend files
FRONTEND_DIR = os.path.join(os.path.dirname(__file__), '..', 'frontend')
app = Flask(__name__, static_folder=os.path.join(FRONTEND_DIR, 'css'), static_url_path='/css')
CORS(app)

# Configure Google Gemini API
API_KEY = os.getenv('GOOGLE_API_KEY')
if not API_KEY:
    raise ValueError("GOOGLE_API_KEY not found in .env file")

genai.configure(api_key=API_KEY)

# Initialize the model
model = genai.GenerativeModel('gemini-2.5-flash')

# Serve frontend files
@app.route('/')
def serve_index():
    """Serve the main HTML page"""
    return send_from_directory(FRONTEND_DIR, 'index.html')

@app.route('/css/<path:filename>')
def serve_css(filename):
    """Serve CSS files"""
    return send_from_directory(os.path.join(FRONTEND_DIR, 'css'), filename)

@app.route('/js/<path:filename>')
def serve_js(filename):
    """Serve JavaScript files"""
    return send_from_directory(os.path.join(FRONTEND_DIR, 'js'), filename)

@app.route('/generate-notes', methods=['POST'])
def generate_notes():
    """
    Endpoint to generate study notes from rough notes
    Expects JSON: {"notes": "user's rough notes"}
    """
    try:
        data = request.json
        user_notes = data.get('notes', '').strip()
        
        if not user_notes:
            return jsonify({'error': 'No notes provided'}), 400
        
        # Create the prompt for Gemini API
        prompt = f"""You are a helpful study assistant. A student has provided rough study notes. 
Please help them by:
1. Organizing the notes by topic/section
2. Highlighting key concepts in **bold**
3. Providing simple, clear explanations for each concept

User's rough notes:
{user_notes}

Format your response with clear sections and use **bold** for key concepts."""
        
        # Call Gemini API
        response = model.generate_content(prompt)
        
        if response.text:
            return jsonify({
                'success': True,
                'result': response.text
            }), 200
        else:
            return jsonify({'error': 'No response from API'}), 500
            
    except ValueError as ve:
        return jsonify({'error': f'Configuration error: {str(ve)}'}), 500
    except Exception as e:
        return jsonify({'error': f'Error processing notes: {str(e)}'}), 500

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'API is running'}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
