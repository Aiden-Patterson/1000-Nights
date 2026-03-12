// A curated list of Public Domain or Open Access Essays
const essayLibrary = [
    { title: "Self-Reliance", author: "Ralph Waldo Emerson", url: "https://archive.org/details/selfreliance00emeruoft/page/n5/mode/2up" },
    { title: "Politics and the English Language", author: "George Orwell", url: "https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/politics-and-the-english-language/" },
    { title: "The Death of the Moth", author: "Virginia Woolf", url: "https://www.gutenberg.org/files/64510/64510-h/64510-h.htm" },
    { title: "On the Duty of Civil Disobedience", author: "Henry David Thoreau", url: "https://www.gutenberg.org/files/71/71-h/71-h.htm" },
    { title: "The Crack-Up", author: "F. Scott Fitzgerald", url: "https://www.esquire.com/lifestyle/a4310/the-crack-up/" }
];

const essayContent = document.getElementById('essay-content');
const refreshBtn = document.getElementById('refresh-essay-btn');
const manualBtn = document.getElementById('manual-essay-btn');
const manualInput = document.getElementById('manual-essay-title');

function getRandomEssay() {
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