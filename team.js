document.addEventListener("DOMContentLoaded", function() {
    const mentorsDiv = document.getElementById('mentors-container');
    const coordsDiv = document.getElementById('coordinators-container');
    
    // Replace with your actual Google Script URL for the Team Sheet
    const SHEET_API = "https://script.google.com/macros/s/AKfycbyyXTZxurI2NB5BCJN9RNm2F7taAIPvUpnlXY2EmywCV7DgsWR-eFEdssF0L5hb-ohb8w/exec"; 

    async function fetchTeam() {
        try {
            const response = await fetch(SHEET_API);
            const data = await response.json();

            // Clear loading text
            if(mentorsDiv) mentorsDiv.innerHTML = '';
            if(coordsDiv) coordsDiv.innerHTML = '';

            data.forEach(person => {
                // Handle missing images or names gracefully
                const safePhoto = person.photo || 'Assets\Person.png';
                const safeName = person.name || 'Team Member';
                const ldUrl = 'https://Linkedin.com';
                const cardHTML = `
                    <div class="profile-card">
                        <img src="${safePhoto}" alt="" class="profile-img">
                        <h3 class="profile-name">${safeName}</h3>
                        <p class="profile-role">${person.role || ''}</p>
                        <p class="profile-team">${person.team || ''}</p><br>
                        <a href="${person.linkedin || ldUrl}" target="_blank" class="linkedin-btn">
                            <i class="fab fa-linkedin"></i> Connect
                        </a>
                    </div>
                `;

                // Logic to separate Mentors from Coordinators
                const role = (person.role || '').toLowerCase();
                
                if (role.includes('mentor') && mentorsDiv) {
                    mentorsDiv.innerHTML += cardHTML;
                } else if (coordsDiv) {
                    coordsDiv.innerHTML += cardHTML;
                }
            });

        } catch (error) {
            console.error("Error loading team:", error);
            if(mentorsDiv) mentorsDiv.innerHTML = "<p>Failed to load team data. Please refresh.</p>";
        }
    }

    // Run the fetch
    fetchTeam();
});