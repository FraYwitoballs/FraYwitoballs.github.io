// Love Gift Interactive Page
// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {

    // ===== LOVE COUNTER =====
    // Set your relationship start date (year, month, day)
    // Note: Month is 0-indexed (0=January, 11=December)
    const startDate = new Date(2023, 1, 10); // February 10, 2023 - YOUR ACTUAL START DATE

    function updateLoveCounter() {
        const now = new Date();
        const diffMs = now - startDate;

        // Calculate time components
        const seconds = Math.floor(diffMs / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        const remainingHours = hours % 24;
        const remainingMinutes = minutes % 60;
        const remainingSeconds = seconds % 60;

        // Display ONLY in the counter section
        const counterText = `Hemos estado juntos ${days} días, ${remainingHours} horas, ${remainingMinutes} minutos y ${remainingSeconds} segundos`;
        document.getElementById('love-counter-section').textContent = counterText;
    }

    // Update immediately and then every second
    updateLoveCounter();
    setInterval(updateLoveCounter, 1000);

    // ===== SECTION NAVIGATION =====
    const sections = [
        document.getElementById('section-counter'),
        document.getElementById('section-messages'),
        document.getElementById('section-gallery'),
        document.getElementById('section-music'),
        document.getElementById('section-quiz')
    ];

    // Verify all sections exist
    const missingSections = sections.map((section, index) =>
        section === null ? `section-${['counter','messages','gallery','music','quiz'][index]}` : null
    ).filter(Boolean);

    if (missingSections.length > 0) {
        console.error('Missing sections:', missingSections);
    }

    let currentSectionIndex = 0;

    function showSection(index) {
        // Hide all sections
        sections.forEach(section => {
            if (section) {
                section.classList.remove('active');
            }
        });

        // Show the selected section
        if (sections[index]) {
            sections[index].classList.add('active');
            currentSectionIndex = index;
        }

        // Update navigation buttons
        const prevBtn = document.getElementById('prev-section');
        const nextBtn = document.getElementById('next-section');
        if (prevBtn) prevBtn.disabled = (currentSectionIndex === 0);
        if (nextBtn) nextBtn.disabled = (currentSectionIndex === sections.length - 1);
    }

    // Show first section initially
    showSection(0);

    // Navigation button event listeners
    const prevBtn = document.getElementById('prev-section');
    const nextBtn = document.getElementById('next-section');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentSectionIndex > 0) {
                showSection(currentSectionIndex - 1);
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentSectionIndex < sections.length - 1) {
                showSection(currentSectionIndex + 1);
            }
        });
    }

    // ===== CLICKABLE MESSAGE REVEALS (MODAL) =====
    const messageCards = document.querySelectorAll('.message-card');
    const modal = document.getElementById('message-modal');
    const modalText = document.getElementById('modal-message-text');
    const closeBtn = document.querySelector('.close-btn');

    messageCards.forEach(card => {
        card.addEventListener('click', function() {
            const messageText = this.getAttribute('data-message');
            modalText.textContent = messageText;
            modal.style.display = 'block';
        });
    });

    // Close modal when clicking the X
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside the content
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // ===== YOUTUBE PLAYER (AUTO-LOAD SPECIFIC VIDEO) =====
    const youtubePlayerDiv = document.getElementById('youtube-player');

    // The specific video you requested
    const videoID = "hDdaLirf4cQ";
    const youtubeUrl = `https://www.youtube.com/embed/${videoID}`;
    const youtubeWatchUrl = `https://www.youtube.com/watch?v=${videoID}`;

    // Create iframe for the video with responsive container
    youtubePlayerDiv.innerHTML = `
        <div style="position: relative; width: 100%; height: 0; padding-bottom: 56.25%;">
            <iframe
                style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"
                src="${youtubeUrl}"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
            </iframe>
        </div>
        <div style="text-align: center; margin-top: 10px; color: var(--accent-color); font-size: 0.9rem;">
            <a href="${youtubeWatchUrl}" target="_blank" style="color: var(--primary-color); text-decoration: none;">
                ▶️ Ver en YouTube (si el video no se muestra arriba)
            </a>
        </div>
    `;

    // Add error handling for iframe loading
    const iframe = youtubePlayerDiv.querySelector('iframe');
    if (iframe) {
        iframe.onload = () => console.log('YouTube iframe loaded successfully');
        iframe.onerror = () => {
            console.error('Error loading YouTube iframe - possibly blocked for local file:// origin');
            // Show a message to the user
            youtubePlayerDiv.insertAdjacentHTML('beforeend', `<p style="color: var(--accent-color); text-align: center; margin-top: 10px;">El video de YouTube puede no cargarse al abrir el archivo localmente. Por favor, sirva esta página mediante un servidor local (ej: python -m http.server) o ábralo en línea para ver el video incrustado.</p>`);
        };
    }

    // ===== RELATIONSHIP QUIZ =====
    const quizContainer = document.getElementById('quiz-container');
    const submitQuizBtn = document.getElementById('submit-quiz');
    const quizResult = document.getElementById('quiz-result');

    // Define quiz questions
    const quizQuestions = [
        {
            question: "Te acordas cuando nos vimos por primera vez?:",
            options: [
                "Fue a las 5PM",
                "Fue a las 4PM",
                "Fue a las 6PM",
                "Fue a las 8PM"
            ],
            correct: 3
        },
        {
            question: "¿Que dia fue la primera vez que te dije Te amo?",
            options: [
                "14 de Febrero",
                "12 de Febrero",
                "15 de Febrero",
                "10 de Febrero"
            ],
            correct: 3
        },
        {
            question: "¿Te acordas que hiciste cuando llegaste a mi casa?",
            options: [
                "Mi mama te abrazo",
                "Te enojaste porque no te dije nada",
                "Estabas sorpendida",
                "Te asusto el Chochis"
            ],
            correct: 0
        },
        {
            question: "¿Qué frase solía decirte cuando te iba a dejar algo especial?",
            options: [
                "Adivina que Chetos",
                "Sabes que chetos?",
                "Estas lista Chetos?",
                "Mira esto Chetos"
            ],
            correct: 1
        },
        {
            question: "¿Te acordas que dia es especial?",
            options: [
                "Febrero 4",
                "Septiembre 15",
                "Junio 3",
                "Octubre 1"
            ],
            correct: 1
        }
    ];

    // Render quiz
    function renderQuiz() {
        quizContainer.innerHTML = '';
        quizQuestions.forEach((q, index) => {
            const questionDiv = document.createElement('div');
            questionDiv.className = 'quiz-question';
            questionDiv.innerHTML = `
                <h3>Pregunta ${index + 1}: ${q.question}</h3>
                <div class="quiz-options">
                    ${q.options.map((option, optIndex) => `
                        <label class="quiz-option">
                            <input type="radio" name="question${index}" value="${optIndex}">
                            ${option}
                        </label>
                    `).join('')}
                </div>
            `;
            quizContainer.appendChild(questionDiv);
        });
    }

    // Check answers
    submitQuizBtn.addEventListener('click', () => {
        let score = 0;
        quizQuestions.forEach((q, index) => {
            const selected = document.querySelector(`input[name="question${index}"]:checked`);
            if (selected && parseInt(selected.value) === q.correct) {
                score++;
            }
        });

        // Show result
        const percentage = Math.round((score / quizQuestions.length) * 100);
        let message = '';
        if (percentage === 100) {
            message = "💖";
        } else if (percentage >= 80) {
            message = "😊";
        } else if (percentage >= 60) {
            message = "😄";
        } else {
            message = "😘";
        }
        quizResult.textContent = `Obtuviste ${score} de ${quizQuestions.length} (${percentage}%). ${message}`;

        // Optional: Celebrate with confetti or animation
        // For simplicity, we'll just show the message
    });

    // Initialize quiz
    renderQuiz();

    // ===== SHOOTING STARS =====
    const shootingStarsContainer = document.getElementById('shooting-stars');

    function createShootingStar() {
        const star = document.createElement('div');
        star.className = 'shooting-star';

        // Random starting position (left side)
        const startX = Math.random() * window.innerWidth * 0.8; // 0-80% width
        const startY = Math.random() * window.innerHeight * 0.3; // 0-30% height (top area)

        // Random animation duration (2-4 seconds)
        const duration = 2 + Math.random() * 2;

        star.style.left = `${startX}px`;
        star.style.top = `${startY}px`;
        star.style.animationDuration = `${duration}s`;

        shootingStarsContainer.appendChild(star);

        // Remove star after animation ends
        star.addEventListener('animationend', () => {
            star.remove();
        });
    }

    // Create shooting stars at intervals
    setInterval(createShootingStar, 1500); // Every 1.5 seconds

    // Handle window resizing for shooting stars container (already fixed position)
});