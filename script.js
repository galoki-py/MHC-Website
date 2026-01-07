// document.addEventListener("DOMContentLoaded", function() {
//     // 1. Select the placeholder element
//     const navPlaceholder = document.getElementById("nav-placeholder");

//     // Fetch the navbar.html file
//     fetch("navbar.html")
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error("Network response was not ok");
//             }
//             return response.text();
//         })
//         .then(data => {
//             //Insert the navbar HTML into the placeholder
//             navPlaceholder.innerHTML = data;

//             //MOBILE MENU TOGGLE
//             const hamburger = document.getElementById('hamburger');
//             const navLinks = document.getElementById('navLinks');

//             hamburger.addEventListener('click', () => {
//                 navLinks.classList.toggle('active');
//             });

//             //Highlight the active link
//             highlightActiveLink();
//         })
//         .catch(error => console.error("Error loading navbar:", error));
// });

// function highlightActiveLink() {
//     // Get current page URL path
//     const currentPage = window.location.pathname.split("/").pop(); 
    
//     // Select all nav links
//     const navLinks = document.querySelectorAll(".nav-link");

//     navLinks.forEach(link => {
//         // Check if the link's href matches the current page
//         if (link.getAttribute("href") === currentPage) {
//             link.classList.add("active");
//         }
//     });
// }


// // 2. VENT BOX ANIMATION (Visual Only)
// function letItGo() {
//     const input = document.getElementById('ventInput');
//     const box = document.getElementById('ventBox');
//     const successMsg = document.getElementById('ventSuccess');

//     if (input.value.trim() === "") {
//         alert("Please write something first.");
//         return;
//     }

//     // CSS Animation triggers
//     box.style.transform = "scale(0.9) translateY(20px)";
//     box.style.opacity = "0";

//     // Wait for fade out, then show success
//     setTimeout(() => {
//         box.style.display = "none";
//         successMsg.style.display = "block";
//         input.value = ""; // Clear text
//     }, 500);
// }

// function resetVent() {
//     const box = document.getElementById('ventBox');
//     const successMsg = document.getElementById('ventSuccess');

//     successMsg.style.display = "none";
//     box.style.display = "block";
    
//     // Slight delay to allow display:block to render before opacity change
//     setTimeout(() => {
//         box.style.transform = "scale(1) translateY(0)";
//         box.style.opacity = "1";
//     }, 50);
// }

// // 3. TEAM DATA (DUMMY DATA - Replace with Fetch API later)
// const teamData = [
//     { name: "Dr. A. Sharma", role: "Faculty Coordinator", initial: "A" },
//     { name: "Rohan K.", role: "President", initial: "R" },
//     { name: "Sneha P.", role: "Event Lead", initial: "S" },
//     { name: "Vikram S.", role: "Tech Lead", initial: "V" },
//     { name: "Ananya M.", role: "Outreach", initial: "A" }
// ];

// const teamGrid = document.getElementById('teamGrid');

// // Function to render team cards
// function loadTeam() {
//     teamGrid.innerHTML = ""; // Clear existing

//     teamData.forEach(member => {
//         const card = document.createElement('div');
//         card.classList.add('team-card');
        
//         card.innerHTML = `
//             <div class="team-img">${member.initial}</div>
//             <h3>${member.name}</h3>
//             <p>${member.role}</p>
//         `;
        
//         teamGrid.appendChild(card);
//     });
// }

// // Load team on page load
// window.onload = loadTeam;

// const form = document.getElementById('contactForm');
//         const statusMsg = document.getElementById('statusMessage');
//         const submitBtn = document.getElementById('submitBtn');

//         // *** IMPORTANT: PASTE YOUR GOOGLE WEB APP URL HERE ***
//         const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz892cLhbbb0BJuiF7n3IN0El_bWqMcvc-9Ckf2QmCwBxLySrgmsoQ_07bw0fN-IgWo/exec"; 

//         form.addEventListener('submit', e => {
//             e.preventDefault();
            
//             // 1. UI Loading State
//             submitBtn.disabled = true;
//             submitBtn.textContent = "Sending...";
//             submitBtn.classList.add('btn-loading');
//             statusMsg.textContent = "";

//             // 2. Prepare Data
//             let formData = new FormData(form);
//             let data = {
//                 name: formData.get('name'),
//                 email: formData.get('email'),
//                 phone: formData.get('phone'),
//                 message: formData.get('message')
//             };

//             // 3. Send to Google Apps Script
//             fetch(SCRIPT_URL, {
//                 method: "POST",
//                 body: JSON.stringify(data)
//             })
//             .then(res => res.json())
//             .then(response => {
//                 if (response.result === "success") {
//                     statusMsg.textContent = "Message sent successfully! We will get back to you soon.";
//                     statusMsg.className = "success";
//                     form.reset();
//                 } else {
//                     throw new Error(response.error);
//                 }
//             })
//             .catch(error => {
//                 console.error('Error!', error.message);
//                 statusMsg.textContent = "Something went wrong. Please try again later.";
//                 statusMsg.className = "error";
//             })
//             .finally(() => {
//                 // Reset Button
//                 submitBtn.disabled = false;
//                 submitBtn.textContent = "Send Message";
//                 submitBtn.classList.remove('btn-loading');
//             });
//         });





        
//         const SHEET_API = "https://script.google.com/macros/s/AKfycbzdxqBp3pGW1T6p6LmLc02yjDowkHJbKkk96_B1vC43SPBvxq126i0tfNhUFxOL2OHxfQ/exec"; 

//         async function fetchTeam() {
//             try {
//                 const response = await fetch(SHEET_API);
//                 const data = await response.json();

//                 // Clear Loaders
//                 const mentorsDiv = document.getElementById('mentors-container');
//                 const coordsDiv = document.getElementById('coordinators-container');
//                 mentorsDiv.innerHTML = '';
//                 coordsDiv.innerHTML = '';

//                 data.forEach(person => {
//                     // Create Card HTML
//                     const cardHTML = `
//                         <div class="profile-card">
//                             <img src="${person.photo || 'https://via.placeholder.com/150'}" alt="${person.name}" class="profile-img">
//                             <h3 class="profile-name">${person.name}</h3>
//                             <p class="profile-role">${person.role}</p>
//                             <p class="profile-team">${person.team}</p>
//                             <a href="${person.linkedin}" target="_blank" class="linkedin-btn">
//                                 <i class="fab fa-linkedin"></i> Connect
//                             </a>
//                         </div>
//                     `;

//                     // Sort into Mentors vs Coordinators based on Role text
//                     // (Case insensitive check)
//                     const role = person.role.toLowerCase();
                    
//                     if (role.includes('mentor')) {
//                         mentorsDiv.innerHTML += cardHTML;
//                     } else {
//                         // Everyone else goes to Coordinators (or you can add more logic)
//                         coordsDiv.innerHTML += cardHTML;
//                     }
//                 });

//             } catch (error) {
//                 console.error("Error loading team:", error);
//                 document.getElementById('mentors-container').innerHTML = "<p>Failed to load team data.</p>";
//             }
//         }

//         // Run on load
//         fetchTeam();


document.addEventListener("DOMContentLoaded", function() {
    const navPlaceholder = document.getElementById("nav-placeholder");

    // Only run if the placeholder exists
    if (navPlaceholder) {
        fetch("navbar.html")
            .then(response => {
                if (!response.ok) throw new Error("Network response was not ok");
                return response.text();
            })
            .then(data => {
                // 1. Insert Navbar
                navPlaceholder.innerHTML = data;

                // 2. Mobile Menu Logic
                const hamburger = document.getElementById('hamburger');
                const navLinks = document.getElementById('navLinks');
                
                if (hamburger && navLinks) {
                    hamburger.addEventListener('click', () => {
                        navLinks.classList.toggle('active');
                    });
                }

                // 3. Highlight Active Link
                highlightActiveLink();
            })
            .catch(error => console.error("Error loading navbar:", error));
    }
});

function highlightActiveLink() {
    let currentPage = window.location.pathname.split("/").pop();
    
    // Handle the root path (e.g., yoursite.com/) defaulting to index.html
    if (currentPage === "" || currentPage === "/") {
        currentPage = "index.html"; 
    }

    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        // loose comparison to catch 'about' vs 'about.html' inconsistencies if any
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
}