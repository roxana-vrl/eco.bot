let badgesEarned = 0;
let musicPlaying = false;

const questions = {
    beach: {
        question: "There is plastic on the sand! What should we do?",
        options: [
            { text: "Recycle it in the yellow bin", correct: true },
            { text: "Throw it in the ocean", correct: false }
        ],
        funFact: "Great! Sea turtles love clean beaches to lay their eggs! 🐢",
        badge: "Ocean Protector 🌊"
    },
    forest: {
        question: "The forest needs to grow! What do trees need?",
        options: [
            { text: "Water and sunshine", correct: true },
            { text: "Candy and toys", correct: false }
        ],
        funFact: "Trees are amazing! They give us fresh air to breathe! 🌳",
        badge: "Forest Guard 🌳"
    },
    village: {
        question: "How can we make clean electricity from the sun?",
        options: [
            { text: "Use Solar Panels", correct: true },
            { text: "Burn old tires", correct: false }
        ],
        funFact: "Solar energy is clean and never runs out! ⚡",
        badge: "Energy Saver ⚡"
    },
    meadow: {
        question: "Why are bees important for the flowers?",
        options: [
            { text: "They help flowers grow food", correct: true },
            { text: "They just like the color purple", correct: false }
        ],
        funFact: "Bees help grow most of the fruits we eat! 🐝",
        badge: "Bee Friend 🐝"
    }
};

function toggleMusic() {
    const bgMusic = document.getElementById('sound-bg');
    const btn = document.getElementById('music-btn');
    if (!musicPlaying) {
        bgMusic.play().then(() => {
            btn.innerText = "🎵 Music: On";
            musicPlaying = true;
        }).catch(() => {
            btn.innerText = "🎵 Music: Ready";
            musicPlaying = true;
        });
    } else {
        bgMusic.pause();
        btn.innerText = "🎵 Music: Off";
        musicPlaying = false;
    }
}

function startQuiz(zoneId) {
    const quiz = questions[zoneId];
    const overlay = document.getElementById('quiz-overlay');
    const container = document.getElementById('options-container');
    const questionText = document.getElementById('question-text');
    const nextBtn = document.getElementById('next-btn');

    overlay.style.display = 'flex';
    nextBtn.style.display = 'none';
    questionText.innerHTML = quiz.question;
    container.innerHTML = '';

    quiz.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt.text;
        btn.className = 'quiz-option-btn';
        btn.onclick = () => {
            if(opt.correct) {
                // Efect Confetti
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 }
                });

                // Actualizare vizuala zona
                const zone = document.querySelector('.' + zoneId);
                zone.style.filter = "grayscale(0%) brightness(1.1)";
                zone.style.border = "6px solid #4caf50";
                
                questionText.innerHTML = `<span style="font-size: 40px;">🌟 Correct!</span><br><br>${quiz.funFact}<br><br><b style="color:#2e7d32;">Badge: ${quiz.badge}</b>`;
                container.innerHTML = '';
                nextBtn.style.display = 'block';

                badgesEarned++;
                document.getElementById('badge-count').innerText = "🏆 Badges: " + badgesEarned;
                document.getElementById('health-bar').style.width = (10 + (badgesEarned * 22.5)) + "%";
                
                try { document.getElementById('sound-success').play(); } catch(e){}
            } else {
                btn.style.background = "#f44336";
                btn.innerText = "Try again! ❌";
                try { document.getElementById('sound-error').play(); } catch(e){}
            }
        };
        container.appendChild(btn);
    });
}

function closeQuiz() {
    document.getElementById('quiz-overlay').style.display = 'none';
    if(badgesEarned === 4) {
        document.getElementById('robot-text').innerHTML = "<strong>Eco-Bot:</strong> ✨ WE DID IT! The island is beautiful and clean! ✨";
    }
}