// 1. DATA PERTANYAAN KUIS
const quizData = [
    {
        question: "Manakah tag HTML yang benar untuk membuat teks menjadi tebal (bold)?",
        options: ["<bold>", "<strong>", "<bb>", "<italic>"],
        correct: 1
    },
    {
        question: "Property CSS apa yang digunakan untuk mengubah warna teks?",
        options: ["text-color", "font-color", "color", "background-color"],
        correct: 2
    },
    {
        question: "Di dalam CSS Grid, property mana yang digunakan untuk menentukan ukuran kolom?",
        options: ["grid-template-columns", "grid-column-gap", "grid-flex-columns", "grid-layout-columns"],
        correct: 0
    },
    {
        question: "Bagaimana cara memanggil fungsi bernama 'myFunction' di JavaScript?",
        options: ["call myFunction()", "myFunction()", "call function myFunction()", "execute myFunction()"],
        correct: 1
    },
    {
        question: "Manakah atribut HTML yang digunakan untuk menentukan alternatif teks jika gambar gagal dimuat?",
        options: ["title", "src", "alt", "href"],
        correct: 2
    }
];

// 2. STATE APLIKASI
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 60;
let timerInterval = null;

// 3. ELEMEN DOM
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionEl = document.getElementById('current-question');
const totalQuestionsEl = document.getElementById('total-questions');
const timeLeftEl = document.getElementById('time-left');
const timerBar = document.getElementById('timer-bar');
const finalScoreEl = document.getElementById('final-score');
const resultMessageEl = document.getElementById('result-message');

// 4. LOGIKA TOMBOL & NAVIGASI
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
});
restartBtn.addEventListener('click', startQuiz);

// 5. FUNGSI UTAMA KUIS
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    startScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');
    totalQuestionsEl.innerText = quizData.length;
    showQuestion();
}

function showQuestion() {
    // Reset status tombol "Next" dan timer
    nextBtn.classList.add('hide');
    resetTimer();
    startTimer();

    const currentQuiz = quizData[currentQuestionIndex];
    currentQuestionEl.innerText = currentQuestionIndex + 1;
    questionText.innerText = currentQuiz.question;

    // Kosongkan pilihan jawaban sebelumnya
    optionsContainer.innerHTML = '';

    // Generate tombol pilihan jawaban secara dinamis
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(index, button));
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex, selectedBtn) {
    // Hentikan timer begitu user memilih jawaban
    clearInterval(timerInterval);

    const currentQuiz = quizData[currentQuestionIndex];
    const allButtons = optionsContainer.querySelectorAll('.option-btn');

    // Kunci semua tombol agar user tidak bisa klik berkali-kali
    allButtons.forEach(btn => btn.disabled = true);

    // Cek apakah jawaban benar atau salah
    if (selectedIndex === currentQuiz.correct) {
        selectedBtn.classList.add('correct');
        score += 20; // Tambah poin jika benar
    } else {
        selectedBtn.classList.add('wrong');
        // Beri highlight warna hijau pada jawaban yang seharusnya benar
        allButtons[currentQuiz.correct].classList.add('correct');
    }

    // Tampilkan tombol next setelah memberikan feedback
    nextBtn.classList.remove('hide');
}

// 6. LOGIKA TIMER (MANAGEMENT WAKTU)
function startTimer() {
    timeLeft = 60;
    timeLeftEl.innerText = timeLeft;
    timerBar.style.width = '100%';

    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftEl.innerText = timeLeft;
        
        // Animasi menyusutkan progress bar waktu
        const percentage = (timeLeft / 60) * 100;
        timerBar.style.width = `${percentage}%`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
}

function handleTimeOut() {
    const currentQuiz = quizData[currentQuestionIndex];
    const allButtons = optionsContainer.querySelectorAll('.option-btn');

    allButtons.forEach(btn => btn.disabled = true);
    // Tunjukkan jawaban yang benar
    allButtons[currentQuiz.correct].classList.add('correct');
    
    // Kurangi poin karena kehabisan waktu (optional requirement)
    score = Math.max(0, score - 5); 

    nextBtn.classList.remove('hide');
}

// 7. HALAMAN SKOR AKHIR
function showResult() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    finalScoreEl.innerText = score;

    // Custom pesan berdasarkan skor akhir
    if (score === 100) {
        resultMessageEl.innerText = "Wow! Perfect score! You're a Frontend Master! 🏆";
    } else if (score >= 60) {
        resultMessageEl.innerText = "Great job! You have a solid understanding. 👍";
    } else {
        resultMessageEl.innerText = "Keep practicing! You'll get better next time. 💪";
    }
}