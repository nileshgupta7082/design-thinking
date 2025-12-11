// Function to handle the "Start Your Journey" button click
function handleStartJourney() {
    // Smooth scroll to the first main content section (The Problem)
    const problemSection = document.querySelector('.problem-section');
    if (problemSection) {
        problemSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Function to provide a simple, encouraging alert when a feature is clicked
function handleFeatureClick(event) {
    // Only proceed if a list item (li) in the features-list was clicked
    if (event.target.tagName === 'LI' || event.target.closest('li')) {
        const featureName = (event.target.tagName === 'LI' ? event.target : event.target.closest('li')).textContent.trim();
        alert(`You clicked on "${featureName.split('**')[1].split('**')[0]}". Awesome! This tool will be available soon to help you manage your money.`);
    }
}

// --- Event Listeners ---

// 1. Attach click handler to the main button
document.addEventListener('DOMContentLoaded', () => {
    const learnMoreButton = document.getElementById('learnMoreBtn');
    if (learnMoreButton) {
        learnMoreButton.addEventListener('click', handleStartJourney);
    }

    // 2. Attach click handler to the Features List for simple interactivity
    const featuresList = document.getElementById('features-list');
    if (featuresList) {
        featuresList.addEventListener('click', handleFeatureClick);
    }
});

// A simple console log to confirm the script is running
console.log("The Money Map scripts loaded. Ready to start the financial journey!");