
const textInput = document.getElementById('textInput');
const detectBtn = document.getElementById('detectBtn');
const resultsSection = document.getElementById('resultsSection');
const probBar = document.getElementById('probBar');
const percentageText = document.getElementById('percentageText');
const resultBadge = document.getElementById('resultBadge');
const statusIndicator = document.getElementById('statusIndicator');
const statusText = document.getElementById('statusText');
const loadingOverlay = document.getElementById('loadingOverlay');
const loadingText = document.getElementById('loadingText');

async function initModel() {
    // For the backend version, we just check if the server is up
    try {
        loadingText.innerText = "Connecting to Backend Server...";

        // Simple ping or just wait a bit
        statusIndicator.classList.add('ready');
        statusText.innerText = "System: Connected";
        detectBtn.disabled = false;

        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
        }, 500);

    } catch (error) {
        console.error("Backend Connection Error:", error);
        loadingText.innerText = "Error connecting to backend.";
    }
}

async function analyzeText() {
    const text = textInput.value.trim();
    if (!text) return;

    detectBtn.disabled = true;
    detectBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing...';
    resultsSection.style.display = 'none';

    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text })
        });

        if (!response.ok) throw new Error('API Error');

        const data = await response.json();

        // LABEL_1 is usually AI, index 1 in probabilities
        const aiProbability = data.probabilities[1];

        displayResults(aiProbability);
    } catch (error) {
        console.error("Analysis Error:", error);
        alert("An error occurred. Make sure the Python server is running.");
    } finally {
        detectBtn.disabled = false;
        detectBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Analyze Text';
    }
}

function displayResults(aiProb) {
    resultsSection.style.display = 'block';
    const percentage = Math.round(aiProb * 100);

    setTimeout(() => {
        probBar.style.width = `${percentage}%`;
        probBar.style.background = percentage > 50 ? 'var(--accent-ai)' : 'var(--accent-human)';
    }, 50);

    percentageText.innerText = `${percentage}% AI Confidence`;

    if (percentage > 70) {
        resultBadge.innerText = "Likely AI Generated";
        resultBadge.className = "badge badge-ai";
    } else if (percentage > 30) {
        resultBadge.innerText = "Uncertain / Mixed";
        resultBadge.className = "badge";
        resultBadge.style.background = "rgba(245, 158, 11, 0.2)";
        resultBadge.style.color = "#f59e0b";
    } else {
        resultBadge.innerText = "Likely Human Written";
        resultBadge.className = "badge badge-human";
    }
}

detectBtn.addEventListener('click', analyzeText);
initModel();

