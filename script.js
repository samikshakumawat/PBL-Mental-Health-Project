// 🌟 1️⃣ Mood Tracker - Dynamic Affirmations
const moodSlider = document.getElementById('mood');
const moodValueDisplay = document.getElementById('moodValue');
const affirmationElement = document.getElementById('affirmation');

const affirmations = [
    "You are stronger than you think.",
    "Every day is a fresh start.",
    "You deserve peace and happiness.",
    "Keep going, you're doing great!",
    "Believe in yourself!",
    "Stay strong, you've got this!"
];

moodSlider.addEventListener('input', () => {
    const moodValue = moodSlider.value;
    moodValueDisplay.textContent = moodValue;

    const index = Math.min(Math.floor(moodValue / 2), affirmations.length - 1);
    affirmationElement.textContent = affirmations[index];
});

// 🌿 2️⃣ Wellness Checklist - Track Progress with Bounce Effect
const checkboxes = document.querySelectorAll('.checkbox input, .task');
const wellnessSection = document.querySelector('.wellness-section');

const progressMessage = document.createElement('p');
progressMessage.id = 'progressMessage';
progressMessage.style.fontWeight = 'bold';
progressMessage.style.marginTop = '10px';
progressMessage.style.color = '#4db6ac';
document.querySelector('.container').appendChild(progressMessage);

checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateChecklist);
});

function updateChecklist() {
    const checkedCount = document.querySelectorAll('.checkbox input:checked, .task:checked').length;
    const total = checkboxes.length;
    const percentage = Math.round((checkedCount / total) * 100);

    progressMessage.textContent = checkedCount === total
        ? "🎉 Great job! You’ve completed 100% of your wellness checklist!" 
        : `✅ You’ve completed ${percentage}% of your wellness checklist!`;

    if (checkedCount === total) {
        wellnessSection.classList.add('bounce');
        setTimeout(() => wellnessSection.classList.remove('bounce'), 1000);
    }
}

// 🚀 3️⃣ Smooth Scroll Navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 🌈 4️⃣ Subtle Animations on Hover
document.querySelectorAll('.section').forEach(section => {
    section.addEventListener('mouseover', () => {
        section.style.transform = 'scale(1.02)';
        section.style.transition = 'transform 0.3s ease';
    });

    section.addEventListener('mouseout', () => {
        section.style.transform = 'scale(1)';
    });
});

// 🌬️ 5️⃣ Breathing Exercise Logic with Circle Animation
let breathInterval;

function startBreathingExercise() {
    const breathDisplay = document.getElementById("breathDisplay");
    const breathCircle = document.getElementById("breathCircle");
    const type = document.getElementById("breathType").value;

    clearTimeout(breathInterval);
    breathDisplay.textContent = "";
    if (breathCircle) breathCircle.style.transform = "scale(1)";

    if (type === "none") return;

    const stages = {
        box: ["Inhale", "Hold", "Exhale", "Hold"],
        fourSevenEight: ["Inhale", "Hold", "Exhale"],
        equal: ["Inhale", "Exhale"]
    };

    const timings = {
        box: [4000, 4000, 4000, 4000],
        fourSevenEight: [4000, 7000, 8000],
        equal: [5000, 5000]
    };

    let i = 0;
    const cycle = stages[type];
    const durations = timings[type];

    function runStage() {
        const stage = cycle[i];
        breathDisplay.textContent = `${stage}… ${stage === "Inhale" ? "🫁" : stage === "Exhale" ? "🌬️" : "✋"}`;
        
        // Animate circle
        if (breathCircle) {
            if (stage === "Inhale") {
                breathCircle.style.transform = "scale(1.5)";
            } else {
                breathCircle.style.transform = "scale(1)";
            }
        }

        breathDisplay.style.opacity = 1;
        setTimeout(() => {
            breathDisplay.style.opacity = 0.3;
        }, durations[i] - 1000);

        const delay = durations[i];
        i = (i + 1) % cycle.length;
        breathInterval = setTimeout(runStage, delay);
    }

    runStage();
}
function playMusic(file) {
    const player = document.getElementById('audioPlayer');
    player.src = file;
    player.play().catch(error => {
        alert("Oops! Couldn't play the track. Check if the file exists and format is correct.");
        console.error("Audio Playback Error:", error);
    });
}

function playMusic(file) {
    const player = document.getElementById('audioPlayer');
    const source = document.getElementById('audioSource');
    source.src = file;
    player.load();
    player.play().catch(error => {
        alert("Oops! Couldn't play the track. Check if the file exists and format is correct.");
        console.error("Audio Playback Error:", error);
    });
}
