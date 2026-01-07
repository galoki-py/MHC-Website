// Vent Box Animation Functions
// These are attached to 'window' so your HTML onclick="letItGo()" works perfectly.

window.letItGo = function() {
    const input = document.getElementById('ventInput');
    const box = document.getElementById('ventBox');
    const successMsg = document.getElementById('ventSuccess');

    if (input.value.trim() === "") {
        alert("Please write something first.");
        return;
    }

    // Animation triggers
    box.style.transform = "scale(0.9) translateY(20px)";
    box.style.opacity = "0";

    // Wait for fade out, then show success
    setTimeout(() => {
        box.style.display = "none";
        successMsg.style.display = "block";
        input.value = ""; // Clear text
    }, 500);
};

window.resetVent = function() {
    const box = document.getElementById('ventBox');
    const successMsg = document.getElementById('ventSuccess');

    successMsg.style.display = "none";
    box.style.display = "block";
    
    setTimeout(() => {
        box.style.transform = "scale(1) translateY(0)";
        box.style.opacity = "1";
    }, 50);
};