// API Configuration
const API_BASE_URL = 'http://localhost:5000';

// DOM Elements
const notesInput = document.getElementById('notesInput');
const generateBtn = document.getElementById('generateBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const outputContent = document.getElementById('outputContent');
const loadingIndicator = document.getElementById('loadingIndicator');
const errorMessage = document.getElementById('errorMessage');

// Event Listeners
generateBtn.addEventListener('click', handleGenerateNotes);
clearBtn.addEventListener('click', handleClear);
copyBtn.addEventListener('click', handleCopy);

// Allow Enter+Ctrl to generate notes
notesInput.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        handleGenerateNotes();
    }
});

/**
 * Handle generating study notes
 */
async function handleGenerateNotes() {
    const notes = notesInput.value.trim();

    if (!notes) {
        showError('Please enter some notes first!');
        return;
    }

    try {
        // Clear previous error
        hideError();
        
        // Show loading state
        showLoading();
        generateBtn.disabled = true;

        // Call backend API
        const response = await fetch(`${API_BASE_URL}/generate-notes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ notes: notes }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to generate notes');
        }

        const data = await response.json();

        if (data.success && data.result) {
            // Display the generated notes with markdown-like formatting
            displayNotes(data.result);
            copyBtn.classList.remove('hidden');
        } else {
            showError('Unexpected response format from server');
        }

    } catch (error) {
        console.error('Error:', error);
        showError(error.message || 'Failed to generate notes. Please try again.');
    } finally {
        hideLoading();
        generateBtn.disabled = false;
    }
}

/**
 * Display generated notes in the output section
 */
function displayNotes(markdown) {
    // Convert markdown-like formatting to HTML
    let html = markdown
        // Convert **bold** to <strong>bold</strong>
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        // Convert headers (lines starting with #)
        .replace(/^### (.*?)$/gm, '<h3>$1</h3>')
        .replace(/^## (.*?)$/gm, '<h3>$1</h3>')
        .replace(/^# (.*?)$/gm, '<h3>$1</h3>')
        // Convert line breaks
        .split('\n')
        .map((line) => {
            if (line.trim() === '') {
                return '';
            }
            if (line.includes('<h3>') || line.includes('<strong>')) {
                return line;
            }
            return `<p>${line}</p>`;
        })
        .join('');

    outputContent.innerHTML = html;
}

/**
 * Handle clear button
 */
function handleClear() {
    notesInput.value = '';
    outputContent.innerHTML = '<p class="placeholder-text">Generated notes will appear here...</p>';
    copyBtn.classList.add('hidden');
    hideError();
    notesInput.focus();
}

/**
 * Handle copy to clipboard
 */
async function handleCopy() {
    try {
        const text = outputContent.innerText;
        await navigator.clipboard.writeText(text);
        
        // Show success feedback
        const originalText = copyBtn.innerText;
        copyBtn.innerHTML = '<span class="btn-icon">✓</span>Copied!';
        copyBtn.style.backgroundColor = 'var(--success-color)';
        
        setTimeout(() => {
            copyBtn.innerHTML = '<span class="btn-icon">📋</span>Copy to Clipboard';
            copyBtn.style.backgroundColor = '';
        }, 2000);
    } catch (error) {
        showError('Failed to copy to clipboard');
        console.error('Copy error:', error);
    }
}

/**
 * Show loading indicator
 */
function showLoading() {
    loadingIndicator.classList.remove('hidden');
    outputContent.innerHTML = '';
}

/**
 * Hide loading indicator
 */
function hideLoading() {
    loadingIndicator.classList.add('hidden');
}

/**
 * Show error message
 */
function showError(message) {
    errorMessage.textContent = '❌ ' + message;
    errorMessage.classList.remove('hidden');
    outputContent.innerHTML = '<p class="placeholder-text">Generated notes will appear here...</p>';
}

/**
 * Hide error message
 */
function hideError() {
    errorMessage.classList.add('hidden');
}

// Check if backend is running on page load
window.addEventListener('load', () => {
    fetch(`${API_BASE_URL}/health`)
        .catch(() => {
            showError('Backend server not running. Please start the Flask server on port 5000.');
        });
});
