// 1. MOBILE MENU TOGGLE
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 2. VENT BOX ANIMATION (Visual Only)
function letItGo() {
    const input = document.getElementById('ventInput');
    const box = document.getElementById('ventBox');
    const successMsg = document.getElementById('ventSuccess');

    if (input.value.trim() === "") {
        alert("Please write something first.");
        return;
    }

    // CSS Animation triggers
    box.style.transform = "scale(0.9) translateY(20px)";
    box.style.opacity = "0";

    // Wait for fade out, then show success
    setTimeout(() => {
        box.style.display = "none";
        successMsg.style.display = "block";
        input.value = ""; // Clear text
    }, 500);
}

function resetVent() {
    const box = document.getElementById('ventBox');
    const successMsg = document.getElementById('ventSuccess');

    successMsg.style.display = "none";
    box.style.display = "block";
    
    // Slight delay to allow display:block to render before opacity change
    setTimeout(() => {
        box.style.transform = "scale(1) translateY(0)";
        box.style.opacity = "1";
    }, 50);
}

// 3. TEAM DATA (DUMMY DATA - Replace with Fetch API later)
const teamData = [
    { name: "Dr. A. Sharma", role: "Faculty Coordinator", initial: "A" },
    { name: "Rohan K.", role: "President", initial: "R" },
    { name: "Sneha P.", role: "Event Lead", initial: "S" },
    { name: "Vikram S.", role: "Tech Lead", initial: "V" },
    { name: "Ananya M.", role: "Outreach", initial: "A" }
];

const teamGrid = document.getElementById('teamGrid');

// Function to render team cards
function loadTeam() {
    teamGrid.innerHTML = ""; // Clear existing

    teamData.forEach(member => {
        const card = document.createElement('div');
        card.classList.add('team-card');
        
        card.innerHTML = `
            <div class="team-img">${member.initial}</div>
            <h3>${member.name}</h3>
            <p>${member.role}</p>
        `;
        
        teamGrid.appendChild(card);
    });
}

// Load team on page load
window.onload = loadTeam;