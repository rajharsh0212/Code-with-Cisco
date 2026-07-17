document.addEventListener('DOMContentLoaded', () => {
    let timelineIntegrity = 100;
    const integrityDisplay = document.getElementById('integrity-score');
    const buttons = document.querySelectorAll('.choice-btn');
    const feedbackBox = document.getElementById('feedback-box');
    const targetedEdge = document.getElementById('edge-hq-aurora');

    function updateIntegrity(amount) {
        timelineIntegrity += amount;
        // Clamp between 0 and 100
        timelineIntegrity = Math.max(0, Math.min(100, timelineIntegrity));
        integrityDisplay.textContent = timelineIntegrity;

        if (timelineIntegrity <= 50) {
            integrityDisplay.style.color = '#ef4444'; // Red if low
        } else {
            integrityDisplay.style.color = '#10b981'; // Green if good
        }
    }

    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const isCorrect = this.getAttribute('data-correct') === 'true';
            const penalty = parseInt(this.getAttribute('data-penalty'));
            const feedback = this.getAttribute('data-feedback');

            // Disable all buttons after a choice is made
            buttons.forEach(btn => btn.disabled = true);

            if (isCorrect) {
                // Success logic
                updateIntegrity(10);
                feedbackBox.textContent = `SUCCESS: ${feedback}`;
                feedbackBox.className = 'feedback-box success';
                
                // Secure the network edge visually
                targetedEdge.classList.remove('under-attack');
                targetedEdge.classList.add('secured');
                
                // Optional: Add a "Next Level" button here
            } else {
                // Failure logic
                updateIntegrity(-penalty);
                feedbackBox.textContent = `FAILURE: ${feedback} Timeline Integrity compromised.`;
                feedbackBox.className = 'feedback-box error';
                
                // Keep edge under attack, allow retry for game flow
                setTimeout(() => {
                    buttons.forEach(btn => btn.disabled = false);
                    feedbackBox.style.display = 'none';
                }, 3000); // Reset after 3 seconds so they can try again
            }
        });
    });
});
