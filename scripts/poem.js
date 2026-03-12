// Configuration
const POETRY_API_URL = 'https://poetrydb.org/random/1';

// Selectors
const poemDisplay = document.getElementById('poem-display');
const refreshBtn = document.getElementById('refresh-btn');
const manualBtn = document.getElementById('manual-btn');
const manualInput = document.getElementById('manual-title');

// Functions
async function fetchRandomPoem() {
    poemDisplay.innerHTML = '<p class="loading">Searching the archives...</p>';

    try {
        const response = await fetch(POETRY_API_URL);
        const data = await response.json();
        const poem = data[0];

        poemDisplay.innerHTML = `
            <h2>${poem.title}</h2>
            <p class="author">by ${poem.author}</p>
            <div class="lines">${poem.lines.join('\n')}</div>
        `;
    } catch (error) {
        poemDisplay.innerHTML = `<p>Exclamation! We couldn't reach the library. Try again in a moment.</p>`;
        console.error("API Error:", error);
    }
}

function logManualEntry() {
    const title = manualInput.value.trim();
    if (title) {
        alert(`Logged: "${title}". Great job staying on track!`);
        manualInput.value = '';
    } else {
        alert("Please enter a title.");
    }
}

// Event Listeners
refreshBtn.addEventListener('click', fetchRandomPoem);
manualBtn.addEventListener('click', logManualEntry);

// Initial Load
window.addEventListener('DOMContentLoaded', fetchRandomPoem);