// ====================
// Quiz Data by Levels
// ====================
const quizLevels = [
    // Level 1: Basic Computer Science
    [
        {
            question: '1. コンピュータの5大装置に含まれないものはどれですか？',
            options: [
                '制御装置',
                '演算装置',
                '記憶装置',
                'ネットワークインターフェースカード'
            ],
            answer: 3,
            explanation: 'コンピュータの5大装置は、制御装置、演算装置、記憶装置、入力装置、出力装置です。ネットワークインターフェースカードは5大装置には含まれません。'
        },
        {
            question: '2. OSI参照モデルのトランスポート層に該当するプロトコルはどれですか？',
            options: [
                'HTTP',
                'TCP',
                'IP',
                'イーサネット'
            ],
            answer: 1,
            explanation: 'TCP（伝送制御プロトコル）はOSI参照モデルの第4層（トランスポート層）で動作します。HTTPはアプリケーション層、IPはネットワーク層、イーサネットはデータリンク層で動作します。'
        },
        {
            question: '3. 8ビットの2の補数表現で表される符号付き整数の範囲は？',
            options: [
                '0 〜 255',
                '-127 〜 127',
                '-128 〜 127',
                '-256 〜 255'
            ],
            answer: 2,
            explanation: 'nビットの2の補数表現で表される符号付き整数の範囲は、-2^(n-1) 〜 2^(n-1)-1 です。8ビットの場合は-128〜127になります。'
        },
        {
            question: '4. データベーストランザクションのACID特性に含まれないものはどれですか？',
            options: [
                '原子性（Atomicity）',
                '一貫性（Consistency）',
                '分離性（Isolation）',
                '永続性（Durability）',
                '分散性（Distribution）'
            ],
            answer: 4,
            explanation: 'ACID特性は、原子性（Atomicity）、一貫性（Consistency）、分離性（Isolation）、永続性（Durability）の4つで構成されます。分散性（Distribution）は含まれません。'
        },
        {
            question: '5. リレーショナルデータベースで主キー制約を設定した際に自動的に作成されるインデックスの種類は？',
            options: [
                'Bツリーインデックス',
                'ビットマップインデックス',
                '関数インデックス',
                '複合インデックス'
            ],
            answer: 0,
            explanation: '主キー制約を定義すると、一意性を保証し検索パフォーマンスを向上させるために、Bツリーインデックスが自動的に作成されます。'
        },
        {
            question: '6. 平均計算時間がO(n log n)で「ない」ソートアルゴリズムはどれですか？',
            options: [
                'マージソート',
                'ヒープソート',
                'クイックソート',
                'バブルソート'
            ],
            answer: 3,
            explanation: 'バブルソートの平均計算時間はO(n²)です。一方、マージソート、ヒープソート、クイックソートの平均計算時間はO(n log n)です。'
        },
        {
            question: '7. オブジェクト指向プログラミングの特徴で「ない」ものはどれですか？',
            options: [
                'カプセル化',
                '継承',
                'ポリモーフィズム',
                '再帰'
            ],
            answer: 3,
            explanation: 'オブジェクト指向プログラミングの3大要素は、カプセル化、継承、ポリモーフィズムです。再帰はプログラミングのテクニックの1つで、オブジェクト指向の特徴ではありません。'
        },
        {
            question: '8. 非対称鍵（公開鍵）暗号方式のアルゴリズムはどれですか？',
            options: [
                'AES',
                'DES',
                'RSA',
                'SHA-256'
            ],
            answer: 2,
            explanation: 'RSAは非対称鍵暗号方式のアルゴリズムです。AESとDESは共通鍵暗号方式、SHA-256はハッシュ関数です。'
        },
        {
            question: '9. クラウドコンピューティングの主要なサービスモデルで「ない」ものはどれですか？',
            options: [
                'IaaS',
                'PaaS',
                'SaaS',
                'BaaS'
            ],
            answer: 3,
            explanation: '主要なクラウドサービスモデルは、IaaS（Infrastructure as a Service）、PaaS（Platform as a Service）、SaaS（Software as a Service）の3つです。BaaS（Backend as a Service）は主要なモデルには含まれません。'
        },
        {
            question: '10. プロジェクトマネジメントにおけるWBS（作業分解構成図）の正しい説明はどれですか？',
            options: [
                'プロジェクト作業を階層的に分解したもの',
                'プロジェクトのリスクを管理するための表',
                'プロジェクトの進捗状況を示すグラフ',
                'プロジェクトのコストを計算するための表'
            ],
            answer: 0,
            explanation: 'WBS（Work Breakdown Structure）は、プロジェクト作業をより小さく管理しやすい構成要素に階層的に分解したものです。'
        }
    ],
    // Level 2: Web Technologies
    [
        // Add more questions for Level 2 here
    ]
];

// Flattened quiz data for backward compatibility
const quizData = [].concat(...quizLevels);

// ====================
// DOM Elements
// ====================
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options');
const feedbackElement = document.getElementById('feedback-content');
const feedbackContainer = document.getElementById('feedback');
const nextButton = document.getElementById('next-button');
const progressBar = document.getElementById('progress');
const progressText = document.getElementById('progress-text');
const correctCountElement = document.getElementById('correct-count');
const totalQuestionsElement = document.getElementById('total-questions');

// ====================
// Storage Keys
// ====================
const STORAGE_KEYS = {
    LEVEL_SCORES: 'quizLevelScores',
    CURRENT_LEVEL: 'quizCurrentLevel',
    CURRENT_QUESTION: 'quizCurrentQuestion',
    CURRENT_SCORE: 'quizCurrentScore',
    QUIZ_COMPLETED: 'quizCompleted',
    INCORRECT_ANSWERS: 'quizIncorrectAnswers'
};

// ====================
// Game State
// ====================
let currentLevel = 0;
let currentQuestionIndex = 0;
let score = 0;
let levelScores = [];
let quizCompleted = false;
let incorrectAnswers = [];

// ====================
// Save/Load State
// ====================
function saveGameState() {
    try {
        localStorage.setItem(STORAGE_KEYS.LEVEL_SCORES, JSON.stringify(levelScores));
        localStorage.setItem(STORAGE_KEYS.CURRENT_LEVEL, currentLevel);
        localStorage.setItem(STORAGE_KEYS.CURRENT_QUESTION, currentQuestionIndex);
        localStorage.setItem(STORAGE_KEYS.CURRENT_SCORE, score);
        localStorage.setItem(STORAGE_KEYS.QUIZ_COMPLETED, quizCompleted);
        localStorage.setItem(STORAGE_KEYS.INCORRECT_ANSWERS, JSON.stringify(incorrectAnswers));
    } catch (e) {
        console.error('Error saving game state:', e);
    }
}

function loadGameState() {
    try {
        const savedLevelScores = localStorage.getItem(STORAGE_KEYS.LEVEL_SCORES);
        if (savedLevelScores) {
            levelScores = JSON.parse(savedLevelScores);
        }
        
        const savedLevel = localStorage.getItem(STORAGE_KEYS.CURRENT_LEVEL);
        if (savedLevel !== null) {
            currentLevel = parseInt(savedLevel, 10);
        }
        
        const savedQuestion = localStorage.getItem(STORAGE_KEYS.CURRENT_QUESTION);
        if (savedQuestion !== null) {
            currentQuestionIndex = parseInt(savedQuestion, 10);
        }
        
        const savedScore = localStorage.getItem(STORAGE_KEYS.CURRENT_SCORE);
        if (savedScore !== null) {
            score = parseInt(savedScore, 10);
        }
        
        const savedCompleted = localStorage.getItem(STORAGE_KEYS.QUIZ_COMPLETED);
        if (savedCompleted !== null) {
            quizCompleted = savedCompleted === 'true';
        }
        
        const savedIncorrect = localStorage.getItem(STORAGE_KEYS.INCORRECT_ANSWERS);
        if (savedIncorrect) {
            incorrectAnswers = JSON.parse(savedIncorrect);
        }
    } catch (e) {
        console.error('Error loading game state:', e);
        resetGameState();
    }
}

function resetGameState() {
    currentLevel = 0;
    currentQuestionIndex = 0;
    score = 0;
    levelScores = [];
    quizCompleted = false;
    incorrectAnswers = [];
    saveGameState();
}

// ====================
// Show Level Selection
// ====================
function showLevelSelection() {
    // Load saved state when showing level selection
    loadGameState();
    
    levelSelectionContainer.style.display = 'block';
    levelsContainer.innerHTML = '';
    
    // Add continue button if there's a game in progress
    if (currentQuestionIndex > 0 && !quizCompleted) {
        const continueCard = document.createElement('div');
        continueCard.className = 'level-card continue-card';
        continueCard.innerHTML = `
            <div class="level-number">続きから</div>
            <div>レベル ${currentLevel + 1} の続き</div>
            <div class="level-status">${currentQuestionIndex}/${quizLevels[currentLevel]?.length || 0} 問目</div>
        `;
        
        continueCard.addEventListener('click', () => startQuiz(currentLevel, true));
        levelsContainer.appendChild(continueCard);
    }
    
    // Add all level cards
    quizLevels.forEach((level, index) => {
        const levelCard = document.createElement('div');
        levelCard.className = 'level-card';
        if (levelScores[index]) {
            levelCard.classList.add('completed');
        }
        
        levelCard.innerHTML = `
            <div class="level-number">レベル ${index + 1}</div>
            <div>${level.length} 問</div>
            ${levelScores[index] ? 
                `<div class="level-status">スコア: ${levelScores[index].score}/${level.length}</div>` : 
                '<div class="level-status">未挑戦</div>'}
        `;
        
        levelCard.addEventListener('click', () => startQuiz(index, false));
        levelsContainer.appendChild(levelCard);
    });
    
    // Add reset button
    const resetButton = document.createElement('button');
    resetButton.className = 'back-button';
    resetButton.style.marginTop = '20px';
    resetButton.textContent = '進捗をリセット';
    resetButton.addEventListener('click', () => {
        if (confirm('すべての進捗がリセットされます。よろしいですか？')) {
            resetGameState();
            showLevelSelection();
        }
    });
    
    levelsContainer.parentNode.insertBefore(resetButton, levelsContainer.nextSibling);
}

// ====================
// Start Quiz at Specific Level
// ====================
function startQuiz(level, resume = false) {
    levelSelectionContainer.style.display = 'none';
    quizAppContainer.style.display = 'block';
    initQuiz(level, resume);
}

// ====================
// Initialize Quiz
// ====================
function initQuiz(level = 0, resume = false) {
    currentLevel = level;
    
    if (!resume) {
        // Start a new quiz session
        currentQuestionIndex = 0;
        score = 0;
        quizCompleted = false;
        incorrectAnswers = [];
    }
    
    // Update UI
    document.getElementById('current-level').textContent = currentLevel + 1;
    updateQuestionNumber();
    updateScore();
    showQuestion();
    
    // Show quiz container
    document.querySelector('.quiz-container').style.display = 'block';
    document.querySelector('.review-container')?.remove();
    
    // Save the initial state
    saveGameState();
}

// ====================
// Show Question
// ====================
function showQuestion() {
    const currentLevelQuestions = quizLevels[currentLevel] || [];
    
    if (currentQuestionIndex >= currentLevelQuestions.length) {
        endLevel();
        return;
    }

    const currentQuestion = currentLevelQuestions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    // Clear old options
    optionsContainer.innerHTML = '';

    // Add new options
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(button);
    });

    // Hide feedback
    feedbackContainer.classList.remove('show');

    // Update progress
    updateProgress();
    updateQuestionNumber();
}

// ====================
// Show Feedback
// ====================
function showFeedback(isCorrect, explanation) {
    const feedbackContent = document.getElementById('feedback-content');
    feedbackContent.innerHTML = `
        <div class="feedback-${isCorrect ? 'correct' : 'incorrect'}">
            <i class="fas fa-${isCorrect ? 'check-circle' : 'times-circle'}"></i>
            <p>${isCorrect ? '正解です！' : '不正解です'}</p>
            ${!isCorrect ? `<div class="explanation">${explanation}</div>` : ''}
        </div>
    `;
    document.getElementById('feedback').classList.add('show');
}

// ====================
// Select Answer
// ====================
function selectAnswer(selectedIndex) {
    if (quizCompleted) return;

    const currentLevelQuestions = quizLevels[currentLevel] || [];
    const currentQuestion = currentLevelQuestions[currentQuestionIndex];
    const isCorrect = selectedIndex === currentQuestion.answer;

    if (isCorrect) {
        score++;
        updateScore();
    } else {
        incorrectAnswers.push({
            question: currentQuestion.question,
            selectedAnswer: currentQuestion.options[selectedIndex],
            correctAnswer: currentQuestion.options[currentQuestion.answer],
            explanation: currentQuestion.explanation,
            level: currentLevel
        });
    }

    showFeedback(isCorrect, currentQuestion.explanation);
    
    // Disable all options
    const options = document.querySelectorAll('.option');
    options.forEach((option, i) => {
        option.disabled = true;
        if (i === currentQuestion.answer) {
            option.classList.add('correct');
        } else if (i === selectedIndex && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
    
    // Save the updated state
    saveGameState();
}

// ====================
// End Quiz
// ====================
function endQuiz() {
    quizCompleted = true;
    const currentLevelQuestions = quizLevels[currentLevel] || [];
    
    questionElement.textContent = 'クイズ終了！';
    optionsContainer.innerHTML = '';
    
    // Calculate total score across all levels
    const totalQuestions = quizLevels.reduce((sum, level) => sum + level.length, 0);
    const totalCorrect = levelScores.reduce((sum, score) => sum + (score?.score || 0), 0);
    
    const resultMessage = `全${totalQuestions}問中 ${totalCorrect}問正解`;
    const levelResults = levelScores.map((score, index) => 
        `レベル ${index + 1}: ${score?.score || 0}/${score?.total || 0}問`
    ).join('\n');
    
    feedbackElement.innerHTML = `
        <div class="result-summary">
            <h3>クイズ結果</h3>
            <p>${resultMessage}</p>
            <div class="level-results">
                <p>${levelResults}</p>
            </div>
            <div class="quiz-actions">
                ${incorrectAnswers.length > 0 ? 
                    `<button id="review-mistakes" class="review-button">間違えた問題を復習 (${incorrectAnswers.length}問)</button>` 
                    : '<p>全問正解です！おめでとうございます！🎉</p>'}
                <button id="back-to-levels" class="back-button">レベル選択に戻る</button>
                <button id="return-to-menu" class="back-button">メニューに戻る</button>
            </div>
        </div>
    `;
    
    feedbackElement.className = 'feedback-content';
    feedbackContainer.classList.add('show');
    
    if (incorrectAnswers.length > 0) {
        document.getElementById('review-mistakes').addEventListener('click', startReview);
    }
    
    document.getElementById('return-to-menu').addEventListener('click', () => {
        document.getElementById('quiz-app-container').style.display = 'none';
        document.getElementById('mode-selection-container').style.display = 'block';
    });
    
    updateProgress(true);
}

// ====================
// Update Score
// ====================
function updateScore() {
    const currentLevelQuestions = quizLevels[currentLevel] || [];
    correctCountElement.textContent = score;
    totalQuestionsElement.textContent = currentLevelQuestions.length;
}

// ====================
// Update Progress
// ====================
function updateProgress(isComplete = false) {
    const currentLevelQuestions = quizLevels[currentLevel] || [];
    const totalQuestions = currentLevelQuestions.length;
    
    if (isComplete) {
        progressBar.style.width = '100%';
        progressText.textContent = '完了!';
        return;
    }

    const progress = (currentQuestionIndex / totalQuestions) * 100;
    progressBar.style.width = `${progress}%`;
    progressText.textContent = `${currentQuestionIndex + 1}/${totalQuestions}`;
}

// Update question number display
function updateQuestionNumber() {
    const currentLevelQuestions = quizLevels[currentLevel] || [];
    const questionNumber = Math.min(currentQuestionIndex + 1, currentLevelQuestions.length);
    document.getElementById('question-number').textContent = questionNumber;
}

// Handle level completion
function endLevel() {
    const currentLevelQuestions = quizLevels[currentLevel] || [];
    const levelScore = {
        level: currentLevel,
        score: score,
        total: currentLevelQuestions.length,
        timestamp: new Date().toISOString()
    };
    
    // Save level score
    levelScores[currentLevel] = levelScore;
    
    // Mark level as completed in the saved state
    saveGameState();
    
    // Check if there are more levels
    if (currentLevel < quizLevels.length - 1) {
        // Show level completion message
        const percentage = Math.round((score / currentLevelQuestions.length) * 100);
        const message = `レベル ${currentLevel + 1} 完了！\nスコア: ${score}/${currentLevelQuestions.length} (${percentage}%)\n\n次のレベルに進みますか？`;
        
        if (confirm(message)) {
            // Move to next level
            initQuiz(currentLevel + 1);
            return;
        }
    }
    
    // If no more levels or user doesn't want to continue, end the quiz
    endQuiz();
}

// ====================
// Start Review
// ====================
function startReview() {
    const reviewContainer = document.createElement('div');
    reviewContainer.className = 'review-container';
    
    // Group incorrect answers by level
    const incorrectByLevel = {};
    incorrectAnswers.forEach(item => {
        if (!incorrectByLevel[item.level]) {
            incorrectByLevel[item.level] = [];
        }
        incorrectByLevel[item.level].push(item);
    });
    
    let reviewHTML = '<h2>間違えた問題の復習</h2>';
    
    // Add review content for each level
    Object.entries(incorrectByLevel).forEach(([level, items]) => {
        reviewHTML += `<h3>レベル ${parseInt(level) + 1} の間違えた問題</h3>`;
        
        items.forEach((item, index) => {
            reviewHTML += `
                <div class="review-item">
                    <p class="question">${item.question}</p>
                    <p class="incorrect-answer">あなたの回答: ${item.selectedAnswer}</p>
                    <p class="correct-answer">正解: ${item.correctAnswer}</p>
                    <p class="explanation">解説: ${item.explanation}</p>
                </div>
                <hr>
            `;
        });
    });
    
    reviewHTML += `
        <div class="review-actions">
            <button id="retry-quiz" class="review-button">もう一度挑戦する</button>
            <button id="back-to-menu-from-review" class="back-button">メニューに戻る</button>
        </div>
    `;
    
    reviewContainer.innerHTML = reviewHTML;
    document.querySelector('.quiz-container').style.display = 'none';
    document.querySelector('main').appendChild(reviewContainer);
    
    // Add event listeners for review actions
    document.getElementById('retry-quiz').addEventListener('click', () => {
        reviewContainer.remove();
        initQuiz(0); // Restart from level 1
    });
    
    document.getElementById('back-to-menu-from-review').addEventListener('click', () => {
        document.getElementById('quiz-app-container').style.display = 'none';
        document.getElementById('mode-selection-container').style.display = 'block';
        reviewContainer.remove();
    });
}

// ====================
// Next Question
// ====================
function nextQuestion() {
    const currentLevelQuestions = quizLevels[currentLevel] || [];
    currentQuestionIndex++;
    
    // Save the state before showing the next question or ending the level
    saveGameState();
    
    if (currentQuestionIndex < currentLevelQuestions.length) {
        showQuestion();
    } else {
        endLevel();
    }
}

// ====================
// DOM Elements
// ====================
const quizAppContainer = document.getElementById('quiz-app-container');
const modeSelectionContainer = document.getElementById('mode-selection-container');
const topicsContainer = document.getElementById('topics-container');
const mockTestBtn = document.getElementById('mock-test-btn');
const learnTopicsBtn = document.getElementById('learn-topics-btn');
const characterBtn = document.getElementById('character-btn');
const backToMenuBtn = document.getElementById('back-to-menu');
const backToModesBtn = document.getElementById('back-to-modes');
const backToModeBtn = document.getElementById('back-to-mode');

// ====================
// Character Screen
// ====================
function showCharacterScreen() {
    modeSelectionContainer.style.display = 'none';
    const characterContainer = document.createElement('div');
    characterContainer.id = 'character-container';
    characterContainer.className = 'container';
    characterContainer.innerHTML = `
        <header>
            <h1>キャラクター</h1>
            <p>あなたのキャラクターをカスタマイズ</p>
        </header>
        <div class="character-display">
            <div class="character-avatar">
                <i class="fas fa-user-circle" style="font-size: 120px; color: #4a90e2;"></i>
            </div>
            <div class="character-stats">
                <h3>レベル: 1</h3>
                <div class="stat-bar">
                    <span>経験値: </span>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 30%;"></div>
                    </div>
                    <span>30%</span>
                </div>
            </div>
        </div>
        <div class="character-actions">
            <button class="action-button" id="change-avatar">アバターを変更</button>
            <button class="action-button" id="view-achievements">実績を見る</button>
        </div>
        <button class="back-button" id="back-to-modes-from-character">← モード選択に戻る</button>
    `;
    
    document.body.appendChild(characterContainer);
    
    // Add event listener for back button
    document.getElementById('back-to-modes-from-character').addEventListener('click', () => {
        characterContainer.remove();
        modeSelectionContainer.style.display = 'block';
    });
}

// ====================
// Character Screen
// ====================
function showCharacterScreen() {
    modeSelectionContainer.style.display = 'none';
    const characterContainer = document.createElement('div');
    characterContainer.id = 'character-container';
    characterContainer.className = 'container';
    characterContainer.innerHTML = `
        <header>
            <h1>キャラクター</h1>
            <p>あなたのキャラクターをカスタマイズ</p>
        </header>
        <div class="character-display">
            <div class="character-avatar">
                <i class="fas fa-user-circle" style="font-size: 120px; color: #4a90e2;"></i>
            </div>
            <div class="character-stats">
                <h3>レベル: 1</h3>
                <div class="stat-bar">
                    <span>経験値: </span>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 30%;"></div>
                    </div>
                    <span>30%</span>
                </div>
            </div>
        </div>
        <div class="character-actions">
            <button class="action-button" id="change-avatar">アバターを変更</button>
            <button class="action-button" id="view-achievements">実績を見る</button>
        </div>
        <button class="back-button" id="back-to-modes-from-character">← モード選択に戻る</button>
    `;
    
    document.body.appendChild(characterContainer);
    
    // Add event listener for back button
    document.getElementById('back-to-modes-from-character').addEventListener('click', () => {
        characterContainer.remove();
        modeSelectionContainer.style.display = 'block';
    });
}

// Back to level selection when quiz is completed
document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'back-to-levels') {
        quizAppContainer.style.display = 'none';
        modeSelectionContainer.style.display = 'block';
    }
});

// Past exams button event listener
document.getElementById('past-exams-btn').addEventListener('click', () => {
    modeSelectionContainer.style.display = 'none';
    document.getElementById('test-selection-container').style.display = 'block';
    
    // Initialize past exams if not already initialized
    if (typeof pastExamData !== 'undefined' && !pastExamData.initialized) {
        pastExamData.initialized = true;
    }
});

// Test selection event delegation
document.addEventListener('click', (e) => {
    // Handle start test button clicks
    if (e.target && e.target.classList.contains('start-test-btn')) {
        const testId = e.target.getAttribute('data-test');
        document.getElementById('test-selection-container').style.display = 'none';
        document.getElementById('past-exams-container').style.display = 'block';
        pastExamData.init(testId);
    }
    
    // Back to test selection from exam
    if (e.target && (e.target.id === 'back-to-test-selection' || e.target.closest('#back-to-test-selection'))) {
        document.getElementById('past-exams-container').style.display = 'none';
        document.getElementById('test-selection-container').style.display = 'block';
    }
    
    // Back to main from test selection
    if (e.target && (e.target.id === 'back-to-main-from-test' || e.target.closest('#back-to-main-from-test'))) {
        document.getElementById('test-selection-container').style.display = 'none';
        modeSelectionContainer.style.display = 'block';
    }
    
    // Back to main from exam (old button, keeping for compatibility)
    if (e.target && (e.target.id === 'back-to-main' || e.target.closest('#back-to-main'))) {
        document.getElementById('past-exams-container').style.display = 'none';
        modeSelectionContainer.style.display = 'block';
    }
});

// ====================
// Topics Data
// ====================
const topicsData = [
    {
        id: 'networking',
        title: 'ネットワーク',
        icon: 'fa-network-wired',
        description: 'ネットワークの基礎から応用まで学びます。',
        content: 'ネットワークの基本概念、プロトコル、セキュリティなどについて学びます。'
    },
    {
        id: 'database',
        title: 'データベース',
        icon: 'fa-database',
        description: 'データベースの設計と運用を学びます。',
        content: 'リレーショナルデータベースの設計、SQL、正規化などについて学びます。'
    },
    {
        id: 'security',
        title: 'セキュリティ',
        icon: 'fa-shield-alt',
        description: '情報セキュリティの基礎を学びます。',
        content: '暗号化、認証、認可、セキュリティプロトコルなどについて学びます。'
    },
    {
        id: 'os',
        title: 'オペレーティングシステム',
        icon: 'fa-desktop',
        description: 'OSの仕組みと機能を学びます。',
        content: 'プロセス管理、メモリ管理、ファイルシステムなどについて学びます。'
    },
    {
        id: 'algorithm',
        title: 'アルゴリズム',
        icon: 'fa-project-diagram',
        description: '基本的なアルゴリズムを学びます。',
        content: 'ソート、検索、データ構造などについて学びます。'
    },
    {
        id: 'web',
        title: 'Webテクノロジー',
        icon: 'fa-globe',
        description: 'Web技術の基礎を学びます。',
        content: 'HTTP/HTTPS、Webアーキテクチャ、フロントエンド技術などについて学びます。'
    }
];

// ====================
// DOM Elements (already declared earlier)
// ====================

// Initialize event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Mock test button
    if (mockTestBtn) {
        mockTestBtn.addEventListener('click', () => {
            if (modeSelectionContainer) modeSelectionContainer.style.display = 'none';
            if (quizAppContainer) quizAppContainer.style.display = 'block';
            initQuiz();
        });
    }

    // Learn topics button
    if (learnTopicsBtn) {
        learnTopicsBtn.addEventListener('click', () => {
            if (modeSelectionContainer) modeSelectionContainer.style.display = 'none';
            if (topicsContainer) topicsContainer.style.display = 'block';
            renderTopics();
        });
    }

    // Back to modes button (from topics)
    if (backToModesBtn) {
        backToModesBtn.addEventListener('click', () => {
            if (topicsContainer) topicsContainer.style.display = 'none';
            if (modeSelectionContainer) modeSelectionContainer.style.display = 'block';
        });
    }

    // Back to menu button (from quiz)
    if (backToMenuBtn) {
        backToMenuBtn.addEventListener('click', () => {
            if (quizAppContainer) quizAppContainer.style.display = 'none';
            if (modeSelectionContainer) modeSelectionContainer.style.display = 'block';
        });
    }
});

// トピックグリッドを表示
function renderTopics() {
    topicsGrid.innerHTML = '';
    
    topicsData.forEach(topic => {
        const topicElement = document.createElement('div');
        topicElement.className = 'topic-card';
        topicElement.innerHTML = `
            <i class="fas ${topic.icon}"></i>
            <h3>${topic.title}</h3>
            <p>${topic.description}</p>
        `;
        
        topicElement.addEventListener('click', () => {
            showTopicContent(topic);
        });
        
        topicsGrid.appendChild(topicElement);
    });
}

// トピックの詳細を表示
function showTopicContent(topic) {
    topicsGrid.innerHTML = `
        <div class="topic-detail">
            <div class="topic-header">
                <i class="fas ${topic.icon} fa-2x"></i>
                <h2>${topic.title}</h2>
            </div>
            <div class="topic-content">
                <p>${topic.content}</p>
                <button id="back-to-topics" class="back-button">← トピック一覧に戻る</button>
            </div>
        </div>
    `;
    
    document.getElementById('back-to-topics').addEventListener('click', renderTopics);
}

// Next button event listener
document.getElementById('next-button').addEventListener('click', nextQuestion);

// ====================
// Dark Mode Toggle
// ====================
function initDarkMode() {
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check for saved user preference, if any, on load of the website
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    
    // Toggle theme when button is clicked
    themeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-mode');
        if (isDark) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
    
    // Listen for system theme changes
    prefersDarkScheme.addListener((e) => {
        if (e.matches) {
            document.body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
}

// Initialize dark mode when the page loads
window.addEventListener('DOMContentLoaded', initDarkMode);

// モード選択に戻る
backToMenuBtn.addEventListener('click', () => {
    quizAppContainer.style.display = 'none';
    modeSelectionContainer.style.display = 'block';
});

// Character button event listener
characterBtn.addEventListener('click', showCharacterScreen);
