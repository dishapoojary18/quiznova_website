/**
 * ==========================================================================
 * QuizNova - Core Application Logic
 * Pure Vanilla JavaScript implementation with unlimited question support,
 * custom question creator, flexible question counts, robust error safety, and dark mode.
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. CENTRAL APPLICATION STATE
// --------------------------------------------------------------------------
const appState = {
    activeView: "dashboard",    // Options: 'dashboard', 'test', 'result', 'history'
    testMode: "quiz",           // Options: 'quiz', 'mock', 'custom', 'category'
    testTitle: "Quick Quiz",
    selectedCategory: "all",    // Filters
    selectedDifficulty: "all",
    totalTimeAllowed: 0,        // Total test duration in seconds (0 = untimed)
    timeRemaining: 0,           // Timer countdown in seconds
    timerInterval: null,        // Reference for setInterval / clearInterval
    startTime: null,            // Timestamp when current test started
    timeSpent: 0,               // Seconds spent completing the test
    currentQuestions: [],       // Array of question objects for active session
    currentIndex: 0,            // Pointer to current active question index
    userAnswers: {},            // Map of { questionIndex: selectedOptionIndex }
    flaggedQuestions: new Set(),// Set of flagged question indices
    reviewFilter: "all",        // Review tabs: 'all', 'correct', 'incorrect', 'unanswered'
    testHistory: [],            // Array of past test result objects
    theme: "light",             // Active theme mode: 'light' or 'dark'
    pendingCategoryStart: null  // Category waiting to launch from start modal
};

// LocalStorage Keys
const STORAGE_THEME_KEY = "quiznova_theme";
const STORAGE_HISTORY_KEY = "quiznova_history";

// --------------------------------------------------------------------------
// 2. INITIALIZATION & LIFECYCLE
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

/**
 * Initializes application state, loads persistent localStorage data,
 * attaches event listeners safely, and renders initial views.
 */
function initApp() {
    loadTheme();
    loadHistory();
    renderCategories();
    updateDashboardStats();
    setupEventListeners();
    switchView("dashboard");
}

// --------------------------------------------------------------------------
// 3. THEME MANAGEMENT (Light / Dark Mode)
// --------------------------------------------------------------------------
function loadTheme() {
    const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
    if (savedTheme) {
        appState.theme = savedTheme;
    } else {
        const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        appState.theme = prefersDark ? "dark" : "light";
    }
    applyTheme();
}

function toggleTheme() {
    appState.theme = appState.theme === "light" ? "dark" : "light";
    localStorage.setItem(STORAGE_THEME_KEY, appState.theme);
    applyTheme();
    showToast(`Switched to ${appState.theme === 'dark' ? 'Dark' : 'Light'} Mode`);
}

function applyTheme() {
    document.documentElement.setAttribute("data-theme", appState.theme);
    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
        themeBtn.innerHTML = appState.theme === "dark" ? "☀️" : "🌙";
        themeBtn.setAttribute("title", `Switch to ${appState.theme === 'dark' ? 'Light' : 'Dark'} Mode`);
    }
}

// --------------------------------------------------------------------------
// 4. NAVIGATION & VIEW SWITCHING
// --------------------------------------------------------------------------
function switchView(viewName) {
    appState.activeView = viewName;

    // Hide all view sections
    const sections = document.querySelectorAll(".view-section");
    sections.forEach(sec => sec.classList.remove("active-view"));

    // Deactivate nav links
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => link.classList.remove("active"));

    // Activate selected section
    const targetSection = document.getElementById(`view-${viewName}`);
    if (targetSection) {
        targetSection.classList.add("active-view");
    }

    // Activate corresponding nav link
    const activeLink = document.querySelector(`.nav-link[data-target="${viewName}"]`);
    if (activeLink) {
        activeLink.classList.add("active");
    }

    // Close mobile nav menu if open
    const navMenu = document.getElementById("navMenu");
    if (navMenu) navMenu.classList.remove("mobile-open");

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Trigger view-specific rendering
    if (viewName === "history") {
        renderHistory();
    } else if (viewName === "dashboard") {
        updateDashboardStats();
        renderCategories();
    }
}

// --------------------------------------------------------------------------
// 5. EVENT LISTENERS SETUP (CRASH-PROOF NULL GUARDS)
// --------------------------------------------------------------------------
function setupEventListeners() {
    // Safe Helper for Click Event Listeners
    const addClick = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("click", fn);
    };

    // Navigation link clicks
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            const target = e.currentTarget.getAttribute("data-target");
            if (target) switchView(target);
        });
    });

    // Logo click (return to dashboard)
    addClick("navLogo", () => switchView("dashboard"));

    // Mobile nav toggle
    addClick("mobileToggle", () => {
        const menu = document.getElementById("navMenu");
        if (menu) menu.classList.toggle("mobile-open");
    });

    // Theme toggle button
    addClick("themeToggleBtn", toggleTheme);

    // Dashboard Action Buttons
    addClick("btnQuickQuiz", startQuickQuiz);
    addClick("btnFullMock", startMockTest);
    addClick("btnCustomTestModal", openCustomTestModal);

    // Custom Test Modal Controls
    addClick("closeCustomModal", closeCustomTestModal);
    addClick("cancelCustomModal", closeCustomTestModal);

    const customForm = document.getElementById("customTestForm");
    if (customForm) {
        customForm.addEventListener("submit", handleCustomTestSubmit);
    }

    // Add Question Form Handler
    const addQForm = document.getElementById("addQuestionForm");
    if (addQForm) {
        addQForm.addEventListener("submit", handleAddQuestionSubmit);
    }

    // Category Chooser Start Button
    addClick("btnConfirmCategoryStart", confirmCategoryStart);

    // Test Navigation Controls
    addClick("prevQBtn", () => navigateQuestion(-1));
    addClick("nextQBtn", () => navigateQuestion(1));
    addClick("flagBtn", toggleFlagQuestion);
    addClick("togglePaletteBtn", togglePalettePanel);

    // Submit Modal Controls
    addClick("closeSubmitModal", closeSubmitModal);
    addClick("cancelSubmitModal", closeSubmitModal);
    addClick("confirmSubmitBtn", confirmSubmitTest);

    // Result Screen Controls
    addClick("btnRetake", retakeCurrentTest);
    addClick("btnDashboardReturn", () => switchView("dashboard"));

    // Review Filter Tabs
    document.querySelectorAll(".review-tab-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            document.querySelectorAll(".review-tab-btn").forEach(b => b.classList.remove("btn-primary"));
            document.querySelectorAll(".review-tab-btn").forEach(b => b.classList.add("btn-outline"));
            e.currentTarget.classList.remove("btn-outline");
            e.currentTarget.classList.add("btn-primary");
            
            appState.reviewFilter = e.currentTarget.getAttribute("data-filter");
            renderAnswerReview();
        });
    });

    // History Page Controls
    addClick("btnClearHistory", openClearHistoryModal);
    addClick("closeClearModal", closeClearHistoryModal);
    addClick("cancelClearModal", closeClearHistoryModal);
    addClick("confirmClearBtn", clearHistory);
}

// --------------------------------------------------------------------------
// 6. QUESTION BANK & CATEGORIES RENDER
// --------------------------------------------------------------------------
function renderCategories() {
    const grid = document.getElementById("categoriesGrid");
    if (!grid) return;

    const categories = [
        { id: "web-dev", name: "Web Development", desc: "HTML5, CSS3, JavaScript core concepts & DOM manipulation." },
        { id: "gk", name: "General Knowledge", desc: "World history, geography, sports, and international facts." },
        { id: "science-tech", name: "Science & Tech", desc: "Physics, biology, space exploration, and computer hardware." },
        { id: "dsa", name: "Data Structures & Algorithms", desc: "Stacks, queues, trees, sorting algorithms, and complexity." },
        { id: "python-prog", name: "Python & Programming", desc: "Python data structures, decorators, OOP, and string operations." },
        { id: "db-networks", name: "Databases & Networks", desc: "SQL queries, relational normalization, OSI layers, and HTTP codes." }
    ];

    const userQuestions = getUserQuestions();

    grid.innerHTML = categories.map(cat => {
        const staticCount = QUESTION_BANK.filter(q => q.category === cat.id).length;
        const userCount = userQuestions.filter(q => q.category === cat.id).length;
        const totalAvailable = staticCount + userCount;

        return `
            <div class="card category-card">
                <div>
                    <div class="category-header">
                        <h3 class="category-title">${escapeHTML(cat.name)}</h3>
                        <span class="badge badge-category">${totalAvailable}+ Qs</span>
                    </div>
                    <p class="category-desc">${escapeHTML(cat.desc)}</p>
                </div>
                <button class="btn btn-secondary btn-sm" onclick="openCategoryStartModal('${cat.id}')">
                    Start Topic Quiz →
                </button>
            </div>
        `;
    }).join("");
}

// --------------------------------------------------------------------------
// 7. TEST GENERATION & LAUNCHING
// --------------------------------------------------------------------------

// Quick Quiz: 5 random questions using getQuestionPool (unlimited capability)
function startQuickQuiz() {
    const questions = getQuestionPool("all", "all", 5);
    initiateTestSession(questions, "Quick Quiz", 0, "quiz");
}

// Full Mock Test: 15 questions, 15 minute timer
function startMockTest() {
    const questions = getQuestionPool("all", "all", 15);
    initiateTestSession(questions, "Full Mock Test", 15 * 60, "mock");
}

// Category Start Modal Launcher (Safe ID based lookup)
function openCategoryStartModal(catId) {
    const catNameMap = {
        "web-dev": "Web Development",
        "gk": "General Knowledge",
        "science-tech": "Science & Tech",
        "dsa": "Data Structures & Algorithms",
        "python-prog": "Python & Programming",
        "db-networks": "Databases & Networks"
    };

    const catName = catNameMap[catId] || "Topic Quiz";
    appState.pendingCategoryStart = { id: catId, name: catName };

    const titleEl = document.getElementById("catModalTitle");
    if (titleEl) titleEl.textContent = `${catName} Quiz`;

    const modal = document.getElementById("categoryStartModal");
    if (modal) modal.classList.add("active");
}

function closeCategoryStartModal() {
    const modal = document.getElementById("categoryStartModal");
    if (modal) modal.classList.remove("active");
    appState.pendingCategoryStart = null;
}

function confirmCategoryStart() {
    if (!appState.pendingCategoryStart) return;

    const countInput = document.getElementById("catQCountInput");
    const count = parseInt(countInput ? countInput.value : "10", 10) || 10;
    const catId = appState.pendingCategoryStart.id;
    const catName = appState.pendingCategoryStart.name;

    closeCategoryStartModal();

    const questions = getQuestionPool(catId, "all", count);
    const timeLimitMins = Math.max(5, Math.ceil(count * 0.8)); // 0.8 mins per Q
    initiateTestSession(questions, `${catName} Challenge (${count} Qs)`, timeLimitMins * 60, "category");
}

// Open / Close Custom Test Modal
function openCustomTestModal() {
    const modal = document.getElementById("customTestModal");
    if (modal) modal.classList.add("active");
}

function closeCustomTestModal() {
    const modal = document.getElementById("customTestModal");
    if (modal) modal.classList.remove("active");
}

function handlePresetQuestionCountChange(val) {
    const customGroup = document.getElementById("customCountInputGroup");
    if (customGroup) {
        customGroup.style.display = (val === "custom") ? "block" : "none";
    }
}

// Handle Custom Test Form Submission with Unlimited Question Support
function handleCustomTestSubmit(e) {
    e.preventDefault();
    const category = document.getElementById("customCategory").value;
    const difficulty = document.getElementById("customDifficulty").value;
    
    const presetVal = document.getElementById("customCountPreset").value;
    let count = 10;
    if (presetVal === "custom") {
        count = parseInt(document.getElementById("customCountInput").value, 10) || 10;
    } else {
        count = parseInt(presetVal, 10) || 10;
    }

    if (count <= 0) count = 5;
    if (count > 500) count = 500; // Upper limit safeguard

    const timeLimitMins = parseInt(document.getElementById("customTime").value, 10);

    closeCustomTestModal();

    const questions = getQuestionPool(category, difficulty, count);
    initiateTestSession(questions, `Custom Test (${count} Qs)`, timeLimitMins * 60, "custom");
}

// Add Custom User Question Dialog Controls
function openAddQuestionModal() {
    const modal = document.getElementById("addQuestionModal");
    if (modal) modal.classList.add("active");
}

function closeAddQuestionModal() {
    const modal = document.getElementById("addQuestionModal");
    if (modal) modal.classList.remove("active");
    const form = document.getElementById("addQuestionForm");
    if (form) form.reset();
}

function handleAddQuestionSubmit(e) {
    e.preventDefault();
    
    const categoryEl = document.getElementById("newQCategory");
    const category = categoryEl.value;
    const categoryName = categoryEl.options[categoryEl.selectedIndex].text;
    const difficulty = document.getElementById("newQDifficulty").value;
    const questionText = document.getElementById("newQText").value.trim();
    const opt0 = document.getElementById("newOpt0").value.trim();
    const opt1 = document.getElementById("newOpt1").value.trim();
    const opt2 = document.getElementById("newOpt2").value.trim();
    const opt3 = document.getElementById("newOpt3").value.trim();
    const correctIndex = parseInt(document.getElementById("newQCorrect").value, 10);
    const explanation = document.getElementById("newQExplanation").value.trim();

    if (!questionText || !opt0 || !opt1 || !opt2 || !opt3) {
        showToast("Please fill in all question fields and options.", "error");
        return;
    }

    const newQuestion = {
        id: `user-${Date.now()}`,
        category: category,
        categoryName: categoryName,
        difficulty: difficulty,
        question: questionText,
        options: [opt0, opt1, opt2, opt3],
        correctIndex: correctIndex,
        explanation: explanation || "Custom user question."
    };

    if (saveUserQuestion(newQuestion)) {
        showToast("New custom question saved successfully!");
        closeAddQuestionModal();
        renderCategories();
    } else {
        showToast("Error saving question to localStorage.", "error");
    }
}

/**
 * Initializes test session variables and starts test view.
 */
function initiateTestSession(questions, title, timeLimitSeconds, mode) {
    if (!questions || questions.length === 0) {
        showToast("Unable to launch test. Question bank is empty.");
        return;
    }

    // Reset session state
    appState.currentQuestions = questions;
    appState.currentIndex = 0;
    appState.userAnswers = {};
    appState.flaggedQuestions = new Set();
    appState.testTitle = title;
    appState.testMode = mode;
    appState.totalTimeAllowed = timeLimitSeconds;
    appState.timeRemaining = timeLimitSeconds;
    appState.startTime = Date.now();

    // Reset palette panel visibility and toggle button
    const palettePanel = document.getElementById("palettePanel");
    if (palettePanel) palettePanel.classList.add("hidden");
    const paletteBtn = document.getElementById("togglePaletteBtn");
    if (paletteBtn) paletteBtn.classList.remove("active");

    // Start countdown timer if applicable
    clearInterval(appState.timerInterval);
    const timerBox = document.getElementById("timerBox");
    if (timeLimitSeconds > 0) {
        if (timerBox) timerBox.style.display = "inline-flex";
        startTimer();
    } else {
        if (timerBox) timerBox.style.display = "none";
    }

    // Render interface & switch view
    const titleDisp = document.getElementById("testTitleDisplay");
    if (titleDisp) titleDisp.textContent = title;

    renderQuestion();
    renderQuestionPalette();
    switchView("test");
}

// --------------------------------------------------------------------------
// 8. TIMER MANAGEMENT
// --------------------------------------------------------------------------
function startTimer() {
    updateTimerDisplay();
    appState.timerInterval = setInterval(() => {
        appState.timeRemaining--;
        updateTimerDisplay();

        if (appState.timeRemaining <= 0) {
            clearInterval(appState.timerInterval);
            appState.timeRemaining = 0;
            showToast("Time's up! Submitting test automatically...");
            submitTest();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerBox = document.getElementById("timerBox");
    const timerText = document.getElementById("timerText");
    if (!timerText) return;

    const minutes = Math.floor(appState.timeRemaining / 60);
    const seconds = appState.timeRemaining % 60;
    const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    timerText.textContent = formatted;

    if (appState.totalTimeAllowed > 0 && appState.timeRemaining <= 120) {
        timerBox.classList.add("timer-warning");
    } else {
        timerBox.classList.remove("timer-warning");
    }
}

// --------------------------------------------------------------------------
// 9. QUESTION RENDERING & OPTION SELECTION
// --------------------------------------------------------------------------
function renderQuestion() {
    const q = appState.currentQuestions[appState.currentIndex];
    const total = appState.currentQuestions.length;
    const currentNum = appState.currentIndex + 1;

    // Update Question Meta
    const qNumEl = document.getElementById("questionNumber");
    if (qNumEl) qNumEl.textContent = `Question ${currentNum} of ${total}`;

    const catBadge = document.getElementById("categoryBadge");
    if (catBadge) catBadge.textContent = q.categoryName;
    
    const diffBadge = document.getElementById("difficultyBadge");
    if (diffBadge) {
        diffBadge.textContent = q.difficulty.toUpperCase();
        diffBadge.className = `badge badge-${q.difficulty}`;
    }

    // Update Flag Button state
    const flagBtn = document.getElementById("flagBtn");
    if (flagBtn) {
        if (appState.flaggedQuestions.has(appState.currentIndex)) {
            flagBtn.classList.add("flagged");
            flagBtn.innerHTML = "🚩 Flagged";
        } else {
            flagBtn.classList.remove("flagged");
            flagBtn.innerHTML = "⚑ Flag for Review";
        }
    }

    // Update Progress Bar
    const progressPercent = Math.round((currentNum / total) * 100);
    const pFill = document.getElementById("progressFill");
    if (pFill) pFill.style.width = `${progressPercent}%`;

    const pText = document.getElementById("progressPercentText");
    if (pText) pText.textContent = `${progressPercent}%`;

    // Render Question Text
    const qText = document.getElementById("questionText");
    if (qText) qText.textContent = q.question;

    // Render Options
    const optionsContainer = document.getElementById("optionsGrid");
    if (optionsContainer) {
        const prefixes = ["A", "B", "C", "D"];
        const selectedOption = appState.userAnswers[appState.currentIndex];

        optionsContainer.innerHTML = q.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            return `
                <div class="option-card ${isSelected ? 'selected' : ''}" onclick="selectOption(${idx})">
                    <span class="option-prefix">${prefixes[idx]}</span>
                    <span class="option-content">${escapeHTML(opt)}</span>
                </div>
            `;
        }).join("");
    }

    // Update Navigation Buttons (Prev / Next / Submit)
    const prevBtn = document.getElementById("prevQBtn");
    if (prevBtn) prevBtn.disabled = appState.currentIndex === 0;

    const nextBtn = document.getElementById("nextQBtn");
    if (nextBtn) {
        if (appState.currentIndex === total - 1) {
            nextBtn.textContent = "Submit Test ✓";
            nextBtn.className = "btn btn-primary";
        } else {
            nextBtn.textContent = "Next Question →";
            nextBtn.className = "btn btn-primary";
        }
    }

    updatePaletteActiveState();
    renderQuestionPalette();
}

function selectOption(optionIndex) {
    appState.userAnswers[appState.currentIndex] = optionIndex;
    renderQuestion();
}

function toggleFlagQuestion() {
    if (appState.flaggedQuestions.has(appState.currentIndex)) {
        appState.flaggedQuestions.delete(appState.currentIndex);
    } else {
        appState.flaggedQuestions.add(appState.currentIndex);
    }
    renderQuestion();
}

function navigateQuestion(direction) {
    const total = appState.currentQuestions.length;
    const newIndex = appState.currentIndex + direction;

    if (direction === 1 && appState.currentIndex === total - 1) {
        openSubmitModal();
        return;
    }

    if (newIndex >= 0 && newIndex < total) {
        appState.currentIndex = newIndex;
        renderQuestion();
    }
}

// --------------------------------------------------------------------------
// 10. QUESTION PALETTE PANEL (ENHANCED & BUG-FIXED)
// --------------------------------------------------------------------------
function togglePalettePanel() {
    const panel = document.getElementById("palettePanel");
    const btn = document.getElementById("togglePaletteBtn");
    if (panel) {
        const isHidden = panel.classList.contains("hidden");
        if (isHidden) {
            panel.classList.remove("hidden");
            if (btn) btn.classList.add("active");
            renderQuestionPalette();
        } else {
            panel.classList.add("hidden");
            if (btn) btn.classList.remove("active");
        }
    }
}

function renderQuestionPalette() {
    const paletteGrid = document.getElementById("paletteGrid");
    if (!paletteGrid) return;

    paletteGrid.innerHTML = appState.currentQuestions.map((_, idx) => {
        const isAnswered = appState.userAnswers.hasOwnProperty(idx);
        const isFlagged = appState.flaggedQuestions.has(idx);
        const isCurrent = idx === appState.currentIndex;

        let statusClass = "";
        if (isAnswered && isFlagged) {
            statusClass = "answered flagged";
        } else if (isFlagged) {
            statusClass = "flagged";
        } else if (isAnswered) {
            statusClass = "answered";
        }

        if (isCurrent) statusClass += " current";

        return `
            <button type="button" class="palette-item ${statusClass}" data-index="${idx}">
                ${idx + 1}
            </button>
        `;
    }).join("");

    // Attach Event Delegation to Palette Grid for instant jump
    paletteGrid.onclick = function(e) {
        const btn = e.target.closest(".palette-item");
        if (btn && btn.dataset.index !== undefined) {
            const targetIdx = parseInt(btn.dataset.index, 10);
            if (!isNaN(targetIdx)) {
                jumpToQuestion(targetIdx);
            }
        }
    };
}

function updatePaletteActiveState() {
    const items = document.querySelectorAll(".palette-item");
    items.forEach((item, idx) => {
        if (idx === appState.currentIndex) {
            item.classList.add("current");
        } else {
            item.classList.remove("current");
        }
    });
}

function jumpToQuestion(index) {
    if (index >= 0 && index < appState.currentQuestions.length) {
        appState.currentIndex = index;
        renderQuestion();
        
        // Smooth scroll focus to active question card
        const qCard = document.querySelector(".question-card") || document.querySelector(".test-header-bar");
        if (qCard) {
            qCard.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }
}

// --------------------------------------------------------------------------
// 11. SUBMIT TEST & RESULT CALCULATION
// --------------------------------------------------------------------------
function openSubmitModal() {
    const total = appState.currentQuestions.length;
    const answeredCount = Object.keys(appState.userAnswers).length;
    const unansweredCount = total - answeredCount;
    const flaggedCount = appState.flaggedQuestions.size;

    const ansEl = document.getElementById("modalAnsweredCount");
    if (ansEl) ansEl.textContent = answeredCount;

    const unansEl = document.getElementById("modalUnansweredCount");
    if (unansEl) unansEl.textContent = unansweredCount;

    const flagEl = document.getElementById("modalFlaggedCount");
    if (flagEl) flagEl.textContent = flaggedCount;

    const modal = document.getElementById("submitConfirmModal");
    if (modal) modal.classList.add("active");
}

function closeSubmitModal() {
    const modal = document.getElementById("submitConfirmModal");
    if (modal) modal.classList.remove("active");
}

function confirmSubmitTest() {
    closeSubmitModal();
    submitTest();
}

function submitTest() {
    clearInterval(appState.timerInterval);

    const totalQuestions = appState.currentQuestions.length;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    appState.currentQuestions.forEach((q, idx) => {
        const userAnswer = appState.userAnswers[idx];
        if (userAnswer === undefined) {
            unansweredCount++;
        } else if (userAnswer === q.correctIndex) {
            correctCount++;
        } else {
            incorrectCount++;
        }
    });

    const scorePercentage = Math.round((correctCount / totalQuestions) * 100);
    const durationSeconds = Math.round((Date.now() - appState.startTime) / 1000);

    const resultData = {
        id: Date.now(),
        testTitle: appState.testTitle,
        testMode: appState.testMode,
        category: appState.currentQuestions[0] ? appState.currentQuestions[0].categoryName : "General",
        total: totalQuestions,
        score: correctCount,
        correct: correctCount,
        incorrect: incorrectCount,
        unanswered: unansweredCount,
        percentage: scorePercentage,
        timeSpent: durationSeconds,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        timestamp: Date.now()
    };

    appState.testHistory.unshift(resultData);
    saveHistory();
    updateDashboardStats();

    renderResultDashboard(resultData);
    switchView("result");
}

// --------------------------------------------------------------------------
// 12. RESULT DASHBOARD RENDERING
// --------------------------------------------------------------------------
function renderResultDashboard(res) {
    const scorePctEl = document.getElementById("resScorePct");
    if (scorePctEl) scorePctEl.textContent = `${res.percentage}%`;

    const scoreFracEl = document.getElementById("resScoreFraction");
    if (scoreFracEl) scoreFracEl.textContent = `${res.score} / ${res.total} Correct`;

    const scoreCircle = document.getElementById("scoreCircle");
    if (scoreCircle) {
        scoreCircle.style.setProperty("--percentage", res.percentage);
    }

    const statusBadge = document.getElementById("resStatusBadge");
    if (statusBadge) {
        if (res.percentage >= 50) {
            statusBadge.textContent = "🎉 Passed Successfully!";
            statusBadge.className = "badge badge-easy result-status-badge";
        } else {
            statusBadge.textContent = "💪 Needs Improvement - Keep Practicing!";
            statusBadge.className = "badge badge-hard result-status-badge";
        }
    }

    const resCorr = document.getElementById("resCorrect");
    if (resCorr) resCorr.textContent = res.correct;

    const resIncorr = document.getElementById("resIncorrect");
    if (resIncorr) resIncorr.textContent = res.incorrect;

    const resUnans = document.getElementById("resUnanswered");
    if (resUnans) resUnans.textContent = res.unanswered;

    const resAcc = document.getElementById("resAccuracy");
    if (resAcc) resAcc.textContent = `${res.percentage}%`;

    const resTime = document.getElementById("resTimeSpent");
    if (resTime) resTime.textContent = formatSeconds(res.timeSpent);

    appState.reviewFilter = "all";
    renderAnswerReview();
}

function renderAnswerReview() {
    const container = document.getElementById("reviewListContainer");
    if (!container) return;

    const filter = appState.reviewFilter;

    let filteredQuestions = appState.currentQuestions.map((q, idx) => {
        const userAnswer = appState.userAnswers[idx];
        const isCorrect = userAnswer === q.correctIndex;
        const isUnanswered = userAnswer === undefined;
        return { question: q, index: idx, userAnswer, isCorrect, isUnanswered };
    });

    if (filter === "correct") {
        filteredQuestions = filteredQuestions.filter(item => item.isCorrect);
    } else if (filter === "incorrect") {
        filteredQuestions = filteredQuestions.filter(item => !item.isCorrect && !item.isUnanswered);
    } else if (filter === "unanswered") {
        filteredQuestions = filteredQuestions.filter(item => item.isUnanswered);
    }

    if (filteredQuestions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No questions match the selected "${filter}" filter.</p>
            </div>
        `;
        return;
    }

    const prefixes = ["A", "B", "C", "D"];

    container.innerHTML = filteredQuestions.map(item => {
        const { question: q, index: idx, userAnswer, isCorrect, isUnanswered } = item;

        let statusTag = "";
        if (isUnanswered) {
            statusTag = `<span class="badge badge-medium">Not Answered</span>`;
        } else if (isCorrect) {
            statusTag = `<span class="badge badge-easy">✓ Correct</span>`;
        } else {
            statusTag = `<span class="badge badge-hard">✕ Incorrect</span>`;
        }

        const optionsHTML = q.options.map((opt, oIdx) => {
            let optionClass = "";
            let statusIcon = "";

            if (oIdx === q.correctIndex) {
                optionClass = "correct-target";
                statusIcon = " ✓ Correct Answer";
            }
            if (userAnswer === oIdx && !isCorrect) {
                optionClass = "user-wrong";
                statusIcon = " ✕ Your Choice";
            }

            return `
                <div class="review-opt-item ${optionClass}">
                    <span><strong>${prefixes[oIdx]}.</strong> ${escapeHTML(opt)}</span>
                    <span style="font-size: 0.8rem;">${statusIcon}</span>
                </div>
            `;
        }).join("");

        return `
            <div class="review-card">
                <div class="review-q-header">
                    <span class="review-q-text">Q${idx + 1}. ${escapeHTML(q.question)}</span>
                    ${statusTag}
                </div>
                <div class="review-opt-list">
                    ${optionsHTML}
                </div>
                <div class="explanation-box">
                    <strong>Explanation:</strong> ${escapeHTML(q.explanation)}
                </div>
            </div>
        `;
    }).join("");
}

function retakeCurrentTest() {
    const shuffled = shuffleArray([...appState.currentQuestions]);
    initiateTestSession(shuffled, appState.testTitle, appState.totalTimeAllowed, appState.testMode);
}

// --------------------------------------------------------------------------
// 13. LOCAL STORAGE & HISTORY MANAGEMENT
// --------------------------------------------------------------------------
function loadHistory() {
    try {
        const saved = localStorage.getItem(STORAGE_HISTORY_KEY);
        appState.testHistory = saved ? JSON.parse(saved) : [];
    } catch (e) {
        console.error("Error parsing history from localStorage:", e);
        appState.testHistory = [];
    }
}

function saveHistory() {
    try {
        localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(appState.testHistory));
    } catch (e) {
        console.error("Error saving history to localStorage:", e);
    }
}

function openClearHistoryModal() {
    if (appState.testHistory.length === 0) {
        showToast("No test history to clear.");
        return;
    }
    const modal = document.getElementById("clearHistoryModal");
    if (modal) modal.classList.add("active");
}

function closeClearHistoryModal() {
    const modal = document.getElementById("clearHistoryModal");
    if (modal) modal.classList.remove("active");
}

function clearHistory() {
    appState.testHistory = [];
    localStorage.removeItem(STORAGE_HISTORY_KEY);
    closeClearHistoryModal();
    updateDashboardStats();
    renderHistory();
    showToast("Test history cleared successfully.");
}

// --------------------------------------------------------------------------
// 14. STATS & STREAK CALCULATIONS
// --------------------------------------------------------------------------
function updateDashboardStats() {
    const history = appState.testHistory;
    const testsCount = history.length;

    let avgScore = 0;
    let bestScore = 0;

    if (testsCount > 0) {
        const sumPct = history.reduce((acc, curr) => acc + curr.percentage, 0);
        avgScore = Math.round(sumPct / testsCount);
        bestScore = Math.max(...history.map(item => item.percentage));
    }

    const streak = calculateStreak(history);

    const tt = document.getElementById("statTestsTaken");
    if (tt) tt.textContent = testsCount;

    const avg = document.getElementById("statAvgScore");
    if (avg) avg.textContent = `${avgScore}%`;

    const bst = document.getElementById("statBestScore");
    if (bst) bst.textContent = `${bestScore}%`;

    const strk = document.getElementById("statStreak");
    if (strk) strk.textContent = `${streak} Days`;

    const streakDisplay = document.getElementById("navStreakDisplay");
    if (streakDisplay) {
        streakDisplay.textContent = `🔥 ${streak} Day${streak === 1 ? '' : 's'}`;
    }
}

function calculateStreak(history) {
    if (!history || history.length === 0) return 0;

    const dates = Array.from(new Set(history.map(h => {
        const d = new Date(h.timestamp || h.id);
        return d.toISOString().split('T')[0];
    }))).sort().reverse();

    if (dates.length === 0) return 0;

    const todayStr = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (dates[0] !== todayStr && dates[0] !== yesterdayStr) {
        return 0;
    }

    let streak = 1;
    let currentDate = new Date(dates[0]);

    for (let i = 1; i < dates.length; i++) {
        const prevDate = new Date(dates[i]);
        const diffTime = Math.abs(currentDate - prevDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            streak++;
            currentDate = prevDate;
        } else {
            break;
        }
    }

    return streak;
}

// --------------------------------------------------------------------------
// 15. HISTORY VIEW & SCORE TREND BAR CHART
// --------------------------------------------------------------------------
function renderHistory() {
    const historyList = document.getElementById("historyListContainer");
    const chartContainer = document.getElementById("scoreChartContainer");
    if (!historyList || !chartContainer) return;

    if (appState.testHistory.length === 0) {
        chartContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📊</div>
                <h3>No Test History Yet</h3>
                <p>Complete your first quiz to see your performance trends and history here.</p>
                <button class="btn btn-primary btn-sm" style="margin-top:1rem;" onclick="switchView('dashboard')">Take a Quiz Now</button>
            </div>
        `;
        historyList.innerHTML = "";
        return;
    }

    const recent = [...appState.testHistory].reverse().slice(-8);

    chartContainer.innerHTML = `
        <div class="bar-chart-container">
            ${recent.map(item => `
                <div class="chart-bar-wrapper">
                    <span class="chart-bar-val">${item.percentage}%</span>
                    <div class="chart-bar" style="height: ${Math.max(item.percentage, 8)}%;"></div>
                    <span class="chart-bar-label">${escapeHTML(item.category)}</span>
                </div>
            `).join("")}
        </div>
    `;

    historyList.innerHTML = appState.testHistory.map(item => `
        <div class="card history-item">
            <div class="history-info">
                <h4>${escapeHTML(item.testTitle)} — ${escapeHTML(item.category)}</h4>
                <p>Date: ${item.date} | Duration: ${formatSeconds(item.timeSpent)} | Questions: ${item.total}</p>
            </div>
            <div class="history-stats-right">
                <div class="history-score-badge">${item.percentage}%</div>
                <span class="badge ${item.percentage >= 50 ? 'badge-easy' : 'badge-hard'}">
                    ${item.score}/${item.total} Correct
                </span>
            </div>
        </div>
    `).join("");
}

// --------------------------------------------------------------------------
// 16. UTILITY FUNCTIONS
// --------------------------------------------------------------------------
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function escapeHTML(str) {
    if (typeof str !== "string") return str;
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function formatSeconds(seconds) {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
}

function showToast(message, type = "info") {
    let container = document.getElementById("toastContainer");
    if (!container) {
        container = document.createElement("div");
        container.id = "toastContainer";
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(100%)";
        toast.style.transition = "all 0.3s ease";
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}
