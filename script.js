// --- Project Data: SentientAGI Key Facts ---
// Structure: { fact: "The statement to display", link: "URL for verification" }
const SENTIENT_FACTS = [
    {
        fact: "SentientAGI's primary mission is to ensure AGI is open-source and not controlled by a single entity.",
        link: "https://www.sentient.ag/whitepaper" // Placeholder link
    },
    {
        fact: "The GRID is the largest open intelligence network where over 100 models, agents, and tools operate as one unified system.",
        link: "https://www.sentient.ag/grid-info"
    },
    {
        fact: "ROMA is the open-source multi-agent framework that breaks complex goals into subtasks for long-horizon reasoning.",
        link: "https://github.com/sentientagi/roma"
    },
    {
        fact: "Dobby is the world's first fingerprinted AI model, explicitly aligned with pro-crypto and pro-freedom values.",
        link: "https://www.sentient.ag/dobby-model"
    },
    {
        fact: "The Fingerprinting system embeds undetectable, verifiable signatures into AI models for ownership tracking and security.",
        link: "https://www.sentient.ag/whitepaper#fingerprinting"
    },
    {
        fact: "Sentient believes that releasing all breakthroughs open-source proves that openness will outpace closed labs.",
        link: "https://www.sentient.ag/mission"
    },
    {
        fact: "The Open Deep Search tool utilizes reasoning agents and a novel search component to augment open-source LLMs.",
        link: "https://github.com/sentientagi/open-deep-search"
    }
];

// --- DOM Elements ---
const factTextDisplay = document.getElementById('fact-text');
const getFactButton = document.getElementById('get-fact-btn');
const learnMoreLink = document.getElementById('learn-more-link');

// --- Functions ---

/**
 * Chooses a random fact from the array and displays it.
 */
function displayRandomFact() {
    // 1. Get a random index
    const randomIndex = Math.floor(Math.random() * SENTIENT_FACTS.length);
    const fact = SENTIENT_FACTS[randomIndex];

    // 2. Update the text
    factTextDisplay.textContent = fact.fact;

    // 3. Update the 'Learn More' link
    learnMoreLink.href = fact.link;
    learnMoreLink.classList.remove('hidden');

    // Optional: Simple animation effect
    factTextDisplay.style.opacity = 0;
    setTimeout(() => {
        factTextDisplay.style.opacity = 1;
    }, 100);
}

// --- Event Listener ---
getFactButton.addEventListener('click', displayRandomFact);

// --- Initialization ---
// Display a fact when the page loads
document.addEventListener('DOMContentLoaded', () => {
    displayRandomFact();
});