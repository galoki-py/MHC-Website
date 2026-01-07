document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('contactForm');
    const statusMsg = document.getElementById('statusMessage');
    const submitBtn = document.getElementById('submitBtn');

    // YOUR CONTACT FORM GOOGLE SCRIPT URL
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz892cLhbbb0BJuiF7n3IN0El_bWqMcvc-9Ckf2QmCwBxLySrgmsoQ_07bw0fN-IgWo/exec"; 

    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            
            // 1. UI Loading State
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";
            statusMsg.textContent = "";

            // 2. Prepare Data
            let formData = new FormData(form);
            let data = Object.fromEntries(formData.entries());

            // 3. Send to Google Apps Script
            fetch(SCRIPT_URL, {
                method: "POST",
                body: JSON.stringify(data)
            })
            .then(res => res.json())
            .then(response => {
                if (response.result === "success") {
                    statusMsg.textContent = "Message sent successfully!";
                    statusMsg.style.color = "green";
                    form.reset();
                } else {
                    throw new Error(response.error);
                }
            })
            .catch(error => {
                console.error('Error!', error.message);
                statusMsg.textContent = "Something went wrong. Please try again later.";
                statusMsg.style.color = "red";
            })
            .finally(() => {
                // Reset Button
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message";
            });
        });
    }
});