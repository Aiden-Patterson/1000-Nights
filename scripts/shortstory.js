// A curated list of Public Domain short stories
const storyLibrary = [
    { title: "The Tell-Tale Heart", author: "Edgar Allan Poe", url: "https://www.gutenberg.org/files/25525/25525-h/25525-h.htm" },
    { title: "The Lottery", author: "Shirley Jackson", url: "https://www.newyorker.com/magazine/1948/06/26/the-lottery" },
    { title: "To Build a Fire", author: "Jack London", url: "https://london.sonoma.edu/writings/TheNightBorn/buildafire.html" },
    { title: "The Yellow Wallpaper", author: "Charlotte Perkins Gilman", url: "https://www.gutenberg.org/files/1952/1952-h/1952-h.htm" },
    { title: "The Gift of the Magi", author: "O. Henry", url: "https://www.gutenberg.org/files/724/724-h/724-h.htm" }
];

const storyContent = document.getElementById('story-content');
const refreshBtn = document.getElementById('refresh-story-btn');
const manualBtn = document.getElementById('manual-story-btn');
const manualInput = document.getElementById('manual-story-title');

function getRandomStory() {
    const randomIndex = Math.floor(Math.random() * storyLibrary.length);
    const story = storyLibrary[randomIndex];

    storyContent.innerHTML = `
        <h2>${story.title}</h2>
        <p class="author">by ${story.author}</p>
        <p>Bradbury suggests reading stories that "make you feel something."</p>
        <a href="${story.url}" target="_blank" class="btn">Read Story External Link ↗</a>
    `;
}

function logManualStory() {
    const entry = manualInput.value.trim();
    if (entry) {
        alert(`Logged: "${entry}". One night closer to 1000!`);
        manualInput.value = '';
    }
}

refreshBtn.addEventListener('click', getRandomStory);
manualBtn.addEventListener('click', logManualStory);

// Load one on startup
window.addEventListener('DOMContentLoaded', getRandomStory);