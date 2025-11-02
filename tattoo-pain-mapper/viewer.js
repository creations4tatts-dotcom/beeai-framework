// Body Region Pain Data
const painData = {
    head: {
        name: "Head & Face",
        painLevel: 8,
        description: "The head and face are among the most painful areas for tattoos due to thin skin, proximity to bone, and high nerve density. The skull provides little cushioning, making every needle stroke more intense.",
        factors: [
            "Thin skin with minimal fat padding",
            "Direct contact with skull bone",
            "High concentration of nerve endings",
            "Sensitive facial nerves",
            "Difficult to remain still during session"
        ],
        aftercare: [
            "Keep the area clean and dry for the first 24 hours",
            "Apply thin layer of fragrance-free moisturizer 2-3 times daily",
            "Avoid direct sunlight and wear a hat when outdoors",
            "Don't scratch or pick at scabs",
            "Avoid sleeping on the tattooed side",
            "Healing time: 2-3 weeks"
        ],
        tips: [
            "Consider breaking larger pieces into multiple sessions",
            "Take breaks every 30-45 minutes",
            "Practice deep breathing techniques",
            "Eat a good meal before your appointment",
            "Stay hydrated throughout the session"
        ]
    },
    neck: {
        name: "Neck",
        painLevel: 9,
        description: "The neck is extremely painful due to thin, sensitive skin stretched over bone and cartilage. The area has numerous nerve endings and the vibration from the tattoo machine can be particularly uncomfortable.",
        factors: [
            "Very thin, sensitive skin",
            "Close proximity to spine and throat",
            "High nerve density",
            "Difficult positioning during tattooing",
            "Vibrations felt intensely"
        ],
        aftercare: [
            "Keep area clean without over-washing",
            "Use gentle, fragrance-free products",
            "Avoid tight collars and necklaces",
            "Sleep with head elevated on clean pillowcases",
            "Avoid excessive neck movement for first few days",
            "Healing time: 2-4 weeks"
        ],
        tips: [
            "This is not recommended as a first tattoo",
            "Choose a smaller design if possible",
            "Communicate frequently with your artist",
            "Bring numbing cream (discuss with artist first)",
            "Plan for a longer healing process"
        ]
    },
    chest: {
        name: "Chest",
        painLevel: 7,
        description: "Chest tattoos can be quite painful, especially near the sternum and collarbone. The pain level varies significantly depending on the exact location, with areas closer to bone being more sensitive.",
        factors: [
            "Proximity to sternum and ribs",
            "Thin skin over bone in some areas",
            "Sensitive nipple area",
            "Breathing can make tattooing challenging",
            "Large surface area may require long sessions"
        ],
        aftercare: [
            "Wear loose, breathable clothing",
            "Avoid tight bras or chest straps",
            "Clean gently in the shower",
            "Apply moisturizer carefully to avoid nipple area",
            "Sleep on your back if possible",
            "Healing time: 2-3 weeks"
        ],
        tips: [
            "Chest pieces often require multiple sessions",
            "The center is more painful than outer areas",
            "Practice controlled breathing",
            "Consider starting with a smaller piece",
            "Avoid gym workouts for first week"
        ]
    },
    arms: {
        name: "Arms",
        painLevel: 4,
        description: "Arms are one of the least painful areas for tattoos, especially the outer portions. The muscle and fat provide good cushioning, and the area is easy to access and position during tattooing.",
        factors: [
            "Good muscle and fat cushioning",
            "Lower nerve density in outer areas",
            "Easy positioning during session",
            "Inner arm and elbow ditch are more sensitive",
            "Generally well-tolerated by most people"
        ],
        aftercare: [
            "Keep arm clean and moisturized",
            "Avoid tight sleeves during healing",
            "Don't submerge in water (pools, baths) for 2 weeks",
            "Avoid heavy lifting with that arm",
            "Let scabs fall off naturally",
            "Healing time: 2-3 weeks"
        ],
        tips: [
            "Great location for first-time tattoos",
            "Outer arm is less painful than inner",
            "Easy to care for and monitor healing",
            "Can be easily covered or shown",
            "Minimal impact on daily activities"
        ]
    },
    hands: {
        name: "Hands",
        painLevel: 8,
        description: "Hands are very painful due to thin skin, prominent bones, and high nerve density. The constant movement and exposure make both the tattooing process and healing more challenging.",
        factors: [
            "Extremely thin skin",
            "Many bones and tendons close to surface",
            "High concentration of nerve endings",
            "Constant movement and use",
            "Difficult to keep still during session"
        ],
        aftercare: [
            "Keep hands clean but avoid excessive washing",
            "Use gentle, fragrance-free hand cream frequently",
            "Wear loose gloves when necessary",
            "Avoid submerging in water",
            "Be extra careful with hand hygiene",
            "Healing time: 3-4 weeks (may require touch-ups)"
        ],
        tips: [
            "Hand tattoos fade faster and may need touch-ups",
            "Consider career implications (visible tattoo)",
            "Not recommended as a first tattoo",
            "Expect significant swelling",
            "Plan time off from manual work"
        ]
    },
    back: {
        name: "Back",
        painLevel: 5,
        description: "The back offers a large canvas with varying pain levels. Upper back and shoulder blades are more painful, while the middle back with more muscle is generally more comfortable.",
        factors: [
            "Pain varies by specific location",
            "Shoulder blades and spine are more sensitive",
            "Good muscle coverage in most areas",
            "Large pieces require long sessions",
            "Positioning can be uncomfortable"
        ],
        aftercare: [
            "Wear loose, soft clothing",
            "Avoid lying on your back while sleeping",
            "Ask someone to help apply moisturizer",
            "Keep area clean and dry",
            "Avoid backpacks and tight straps",
            "Healing time: 2-3 weeks"
        ],
        tips: [
            "Back pieces are popular for large designs",
            "Middle back is least painful",
            "Bring a friend to help with aftercare",
            "Consider breaking into multiple sessions",
            "Avoid sun exposure during healing"
        ]
    },
    abdomen: {
        name: "Abdomen",
        painLevel: 6,
        description: "Abdomen tattoos can be moderately to very painful depending on body composition and exact placement. Areas with more fat are less painful, while areas near the ribs or hip bones are more sensitive.",
        factors: [
            "Pain varies with body composition",
            "Softer tissue can be more sensitive",
            "Proximity to ribs increases pain",
            "Breathing and movement affect process",
            "Ticklish sensation for some people"
        ],
        aftercare: [
            "Wear loose, high-waisted or low-waisted clothing",
            "Avoid tight waistbands and belts",
            "Keep area clean and moisturized",
            "Avoid ab workouts for 2 weeks",
            "Sleep in comfortable positions",
            "Healing time: 2-3 weeks"
        ],
        tips: [
            "Consider weight fluctuations (pregnancy, etc.)",
            "Side abdomen is generally less painful",
            "Stay relaxed and breathe normally",
            "Avoid large meals before session",
            "Plan around menstrual cycle if applicable"
        ]
    },
    legs: {
        name: "Legs",
        painLevel: 5,
        description: "Leg tattoos have moderate pain levels that vary by location. Thighs are generally less painful due to muscle and fat, while shins, knees, and ankles are significantly more painful due to proximity to bone.",
        factors: [
            "Thighs have good cushioning",
            "Shins and knees are very painful",
            "Calves are moderately painful",
            "Large surface area available",
            "Swelling is common in lower legs"
        ],
        aftercare: [
            "Elevate legs when resting to reduce swelling",
            "Wear loose pants or skirts",
            "Avoid tight socks or boots",
            "Keep area clean and moisturized",
            "Avoid intense leg workouts for 2 weeks",
            "Healing time: 2-4 weeks"
        ],
        tips: [
            "Thighs are great for first-time large pieces",
            "Avoid shins and knees if pain-sensitive",
            "Expect more swelling in lower leg tattoos",
            "Shave area 24 hours before appointment",
            "Wear comfortable, loose clothing to appointment"
        ]
    },
    feet: {
        name: "Feet",
        painLevel: 9,
        description: "Feet are among the most painful areas for tattoos due to thin skin, prominent bones, and high nerve density. The constant movement and pressure from walking make healing particularly challenging.",
        factors: [
            "Extremely thin skin over bones",
            "High concentration of nerve endings",
            "Constant pressure from walking",
            "Difficult to keep still",
            "Tops of feet especially painful"
        ],
        aftercare: [
            "Avoid walking as much as possible for first few days",
            "Wear loose, open-toed shoes",
            "Elevate feet to reduce swelling",
            "Keep extremely clean (feet carry bacteria)",
            "Avoid socks and tight footwear",
            "Healing time: 3-4 weeks (may require touch-ups)"
        ],
        tips: [
            "Foot tattoos often require touch-ups",
            "Plan time off work if job requires standing",
            "Not recommended as a first tattoo",
            "Expect significant swelling",
            "Consider seasonal timing (avoid summer)",
            "Bring flip-flops to wear home"
        ]
    }
};

// Modal Functions
function showPainInfo(region) {
    const data = painData[region];
    if (!data) return;

    const modal = document.getElementById('painModal');
    document.getElementById('modalTitle').textContent = data.name;
    document.getElementById('modalPainLevel').textContent = `Pain Level: ${data.painLevel}/10`;
    document.getElementById('modalPainLevel').className = `pain-level-badge pain-${data.painLevel}`;
    document.getElementById('modalPainDescription').textContent = data.description;

    // Populate factors
    const factorsList = document.getElementById('modalFactors');
    factorsList.innerHTML = data.factors.map(factor => `<li>${factor}</li>`).join('');

    // Populate aftercare
    const aftercareContent = document.getElementById('modalAftercare');
    aftercareContent.innerHTML = `<ul class="aftercare-list">${data.aftercare.map(item => `<li>${item}</li>`).join('')}</ul>`;

    // Populate tips
    const tipsList = document.getElementById('modalTips');
    tipsList.innerHTML = data.tips.map(tip => `<li>${tip}</li>`).join('');

    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
}

function closeModal() {
    const modal = document.getElementById('painModal');
    modal.classList.remove('active');
    setTimeout(() => modal.style.display = 'none', 300);
}

function showInstructions() {
    const modal = document.getElementById('instructionsModal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
}

function closeInstructions() {
    const modal = document.getElementById('instructionsModal');
    modal.classList.remove('active');
    setTimeout(() => modal.style.display = 'none', 300);
}

// Model Controls
function resetCamera() {
    const modelViewer = document.getElementById('bodyModel');
    modelViewer.cameraOrbit = '0deg 75deg 2.5m';
    modelViewer.fieldOfView = '45deg';
}

let autoRotateEnabled = true;
function toggleAutoRotate() {
    const modelViewer = document.getElementById('bodyModel');
    const icon = document.getElementById('rotateIcon');
    autoRotateEnabled = !autoRotateEnabled;
    
    if (autoRotateEnabled) {
        modelViewer.autoRotate = true;
        icon.textContent = '⏸️';
    } else {
        modelViewer.autoRotate = false;
        icon.textContent = '▶️';
    }
}

function focusRegion(region) {
    // Highlight the selected region button
    document.querySelectorAll('.region-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.region-btn').classList.add('active');
    
    // Show pain info for the region
    showPainInfo(region);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const painModal = document.getElementById('painModal');
    const instructionsModal = document.getElementById('instructionsModal');
    
    if (event.target === painModal) {
        closeModal();
    }
    if (event.target === instructionsModal) {
        closeInstructions();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
        closeInstructions();
    }
});

// Show instructions on first visit
window.addEventListener('load', function() {
    const hasVisited = localStorage.getItem('hasVisitedViewer');
    if (!hasVisited) {
        setTimeout(() => {
            showInstructions();
            localStorage.setItem('hasVisitedViewer', 'true');
        }, 1000);
    }
});
