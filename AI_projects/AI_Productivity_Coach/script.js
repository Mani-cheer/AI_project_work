// Replace with your actual Google Generative AI API key
// Get your API key from: https://makersuite.google.com/app/apikey
const API_KEY = "Your_APIKey";
const API_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

// DOM Elements
const goalForm = document.getElementById('goalForm');
const goalInput = document.getElementById('goalInput');
const resultSection = document.getElementById('resultSection');
const resultContent = document.getElementById('resultContent');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorContainer = document.getElementById('errorContainer');

// Event Listener
goalForm.addEventListener('submit', handleFormSubmit);

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const goal = goalInput.value.trim();
    
    if (!goal) {
        showError('Please enter your goal!');
        return;
    }

    if (!API_KEY || API_KEY === 'YOUR_GOOGLE_API_KEY_HERE') {
        showError('❌ API key not configured! Please add your Google API key in script.js');
        return;
    }

    // Show loading state
    resultSection.classList.remove('hidden');
    loadingSpinner.classList.remove('hidden');
    resultContent.innerHTML = '';
    errorContainer.classList.add('hidden');

    try {
        const response = await generateActionPlan(goal);
        displayResults(response);
    } catch (error) {
        console.error('Error:', error);
        showError(`Error: ${error.message}`);
        resultSection.classList.add('hidden');
    } finally {
        loadingSpinner.classList.add('hidden');
    }
}

async function generateActionPlan(goal) {
    const prompt = `You are a motivational productivity coach. The user has set this goal: "${goal}"

Please provide a comprehensive action plan in the following format:

1. ACTIONABLE STEPS (provide 5-7 small, achievable steps)
Format each step as:
- Step X: [Step title]
  Time estimate: [X] hours/days
  Description: [Brief description]

2. MOTIVATION TIPS (provide 3-4 encouraging tips)
Format as bullet points

3. WEEKLY ACTION PLAN (create a 7-day action plan)
Format as:
- Monday: [Specific tasks]
- Tuesday: [Specific tasks]
etc.

4. FINAL MOTIVATIONAL MESSAGE
Provide an encouraging message to help them get started.

Be specific, practical, and encouraging throughout!`;

    const requestBody = {
        contents: [
            {
                parts: [
                    {
                        text: prompt
                    }
                ]
            }
        ]
    };

    const response = await fetch(`${API_ENDPOINT}?key=${API_KEY}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
        const errorData = await response.json();
        if (response.status === 401 || response.status === 403) {
            throw new Error('Invalid API key. Please check your Google API key in script.js');
        }
        throw new Error(`API Error: ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

function displayResults(response) {
    const sections = parseResponse(response);
    
    let html = '';

    // Display Actionable Steps
    if (sections.steps) {
        html += `
            <div>
                <h3>📋 Your Actionable Steps</h3>
                <div class="steps-container">
                    ${formatSteps(sections.steps)}
                </div>
            </div>
        `;
    }

    // Display Motivation Tips
    if (sections.tips) {
        html += `
            <div class="motivation-box">
                <h3>💪 Motivation Tips</h3>
                ${sections.tips}
            </div>
        `;
    }

    // Display Weekly Plan
    if (sections.weeklyPlan) {
        html += `
            <div class="weekly-plan">
                <h4>📅 Your Weekly Action Plan</h4>
                ${sections.weeklyPlan}
            </div>
        `;
    }

    // Display Final Message
    if (sections.finalMessage) {
        html += `
            <div class="motivation-box" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                <h3>🎯 Let's Get Started!</h3>
                <p>${sections.finalMessage}</p>
            </div>
        `;
    }

    resultContent.innerHTML = html;
}

function parseResponse(response) {
    const sections = {
        steps: '',
        tips: '',
        weeklyPlan: '',
        finalMessage: ''
    };

    // Extract Actionable Steps
    const stepsMatch = response.match(/(?:ACTIONABLE STEPS|Your Actionable Steps)([\s\S]*?)(?:MOTIVATION|Motivation Tips|WEEKLY|Weekly|FINAL|Final|$)/i);
    if (stepsMatch) {
        sections.steps = stepsMatch[1].trim();
    }

    // Extract Motivation Tips
    const tipsMatch = response.match(/(?:MOTIVATION TIPS|Motivation Tips)([\s\S]*?)(?:WEEKLY|Weekly|FINAL|Final|$)/i);
    if (tipsMatch) {
        sections.tips = formatBulletPoints(tipsMatch[1].trim());
    }

    // Extract Weekly Plan
    const weeklyMatch = response.match(/(?:WEEKLY ACTION PLAN|Your Weekly Action Plan)([\s\S]*?)(?:FINAL|Final|$)/i);
    if (weeklyMatch) {
        sections.weeklyPlan = formatWeeklyPlan(weeklyMatch[1].trim());
    }

    // Extract Final Message
    const finalMatch = response.match(/(?:FINAL MOTIVATIONAL MESSAGE|Let's Get Started|Closing Message)([\s\S]*?)$/i);
    if (finalMatch) {
        sections.finalMessage = finalMatch[1].trim().substring(0, 300);
    }

    return sections;
}

function formatSteps(stepsText) {
    const lines = stepsText.split('\n').filter(line => line.trim());
    let stepCount = 0;
    let html = '';

    for (let line of lines) {
        if (line.match(/^[-•*]\s*Step\s*\d+/i) || line.match(/^\d+\./)) {
            stepCount++;
            html += `<div class="step-item">
                <span class="step-number">${stepCount}</span>
                <div class="step-content">${line.replace(/^[-•*]\s*|^\d+\.\s*/, '').trim()}</div>
            </div>`;
        } else if (stepCount > 0 && line.trim()) {
            // Add additional info to last step
            html = html.replace('</div>', `<br><small>${line.trim()}</small></div>`);
        }
    }

    return html || '<p>' + stepsText + '</p>';
}

function formatBulletPoints(text) {
    const lines = text.split('\n').filter(line => line.trim());
    let html = '<ul style="margin-left: 20px; line-height: 1.8;">';

    for (let line of lines) {
        const cleanLine = line.replace(/^[-•*]\s*/, '').trim();
        if (cleanLine) {
            html += `<li>${cleanLine}</li>`;
        }
    }

    html += '</ul>';
    return html;
}

function formatWeeklyPlan(planText) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    let html = '';

    for (let day of days) {
        const dayRegex = new RegExp(`${day}[:\\s]*(.*?)(?=${days.join('|')}|$)`, 'i');
        const match = planText.match(dayRegex);
        
        if (match) {
            const tasks = match[1].trim();
            html += `
                <div class="day-plan">
                    <strong>${day}:</strong> ${tasks}
                </div>
            `;
        }
    }

    return html || '<p>' + planText + '</p>';
}

function showError(message) {
    errorContainer.innerHTML = message;
    errorContainer.classList.remove('hidden');
    resultSection.classList.add('hidden');
}
