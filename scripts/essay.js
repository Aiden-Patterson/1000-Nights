const essayContent = document.getElementById('essay-content');
const refreshBtn = document.getElementById('refresh-essay-btn');
const manualBtn = document.getElementById('manual-essay-btn');
const manualInput = document.getElementById('manual-essay-title');

async function getRandomEssay() {
    const response = await fetch('storage/essays.json');
    const essayLibrary = await response.json();
    const randomIndex = Math.floor(Math.random() * essayLibrary.length);
    const essay = essayLibrary[randomIndex];

    essayContent.innerHTML = `
        <h2>${essay.title}</h2>
        <p class="author">by ${essay.author}</p>
        <p>Bradbury’s Goal: "Broaden the mind so you aren't just a specialist."</p>
        <a href="${essay.url}" target="_blank" class="btn">Read Essay External Link ↗</a>
    `;
}

function logManualEssay() {
    const entry = manualInput.value.trim();
    if (entry) {
        alert(`Logged: "${entry}". Your intellect grows!`);
        manualInput.value = '';
    }
}

refreshBtn.addEventListener('click', getRandomEssay);
manualBtn.addEventListener('click', logManualEssay);

// Load one on startup
window.addEventListener('DOMContentLoaded', getRandomEssay);