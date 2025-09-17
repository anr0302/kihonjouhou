// ====================
// Past Exam Data and Logic
// ====================
const pastExamData = {
    currentQuestion: 0,
    userAnswers: [],
    currentTest: null,
    tests: {
        'kamoku_a': {
            name: '2024年度 基本情報技術者試験 科目A',
            pdfFile: '2024r06_fe_kamoku_a_qs.pdf',
            questions: [
                { id: 1, options: ["ア", "イ", "ウ", "エ"], answer: 2, explanation: "問1の正解はウです。" },
                { id: 2, options: ["ア", "イ", "ウ", "エ"], answer: 3, explanation: "問2の正解はエです。" },
                { id: 3, options: ["ア", "イ", "ウ", "エ"], answer: 1, explanation: "問3の正解はイです。" },
                { id: 4, options: ["ア", "イ", "ウ", "エ"], answer: 3, explanation: "問4の正解はエです。" },
                { id: 5, options: ["ア", "イ", "ウ", "エ"], answer: 2, explanation: "問5の正解はウです。" },
                { id: 6, options: ["ア", "イ", "ウ", "エ"], answer: 0, explanation: "問6の正解はアです。" },
                { id: 7, options: ["ア", "イ", "ウ", "エ"], answer: 2, explanation: "問7の正解はウです。" },
                { id: 8, options: ["ア", "イ", "ウ", "エ"], answer: 2, explanation: "問8の正解はウです。" },
                { id: 9, options: ["ア", "イ", "ウ", "エ"], answer: 2, explanation: "問9の正解はウです。" },
                { id: 10, options: ["ア", "イ", "ウ", "エ"], answer: 3, explanation: "問10の正解はエです。" },
                { id: 11, options: ["ア", "イ", "ウ", "エ"], answer: 2, explanation: "問11の正解はウです。" },
                { id: 12, options: ["ア", "イ", "ウ", "エ"], answer: 3, explanation: "問12の正解はエです。" },
                { id: 13, options: ["ア", "イ", "ウ", "エ"], answer: 2, explanation: "問13の正解はウです。" },
                { id: 14, options: ["ア", "イ", "ウ", "エ"], answer: 2, explanation: "問14の正解はウです。" },
                { id: 15, options: ["ア", "イ", "ウ", "エ"], answer: 3, explanation: "問15の正解はエです。" },
                { id: 16, options: ["ア", "イ", "ウ", "エ"], answer: 3, explanation: "問16の正解はエです。" },
                { id: 17, options: ["ア", "イ", "ウ", "エ"], answer: 0, explanation: "問17の正解はアです。" },
                { id: 18, options: ["ア", "イ", "ウ", "エ"], answer: 3, explanation: "問18の正解はエです。" },
                { id: 19, options: ["ア", "イ", "ウ", "エ"], answer: 3, explanation: "問19の正解はエです。" },
                { id: 20, options: ["ア", "イ", "ウ", "エ"], answer: 0, explanation: "問20の正解はアです。" }
            ]
        },
        'kamoku_b': {
            name: '2024年度 基本情報技術者試験 科目B',
            pdfFile: '2024r06_fe_kamoku_b_qs.pdf',
            questions: [
                { id: 1, options: ["ア", "イ", "ウ", "エ", "カ"], answer: 4, explanation: "問1の正解はカです。" },
                { id: 2, options: ["ア", "イ", "ウ", "エ", "カ"], answer: 0, explanation: "問2の正解はアです。" },
                { id: 3, options: ["ア", "イ", "ウ", "エ"], answer: 1, explanation: "問3の正解はイです。" },
                { id: 4, options: ["ア", "イ", "ウ", "エ", "カ", "キ", "ク", "ケ", "コ"], answer: 6, explanation: "問4の正解はクです。" },
                { id: 5, options: ["ア", "イ", "ウ", "エ", "カ", "キ"], answer: 4, explanation: "問5の正解はカです。" },
                { id: 6, options: ["ア", "イ", "ウ", "エ", "カ", "キ", "ク", "ケ", "コ"], answer: 6, explanation: "問6の正解はクです。" }
            ]
        }
    },
    
    init: function(testId = 'kamoku_a') {
        this.currentTest = testId;
        const test = this.tests[testId];
        if (!test) return;
        
        // Update PDF viewer source
        const pdfViewer = document.getElementById('pdf-viewer');
        if (pdfViewer) {
            pdfViewer.src = `materials/${test.pdfFile}`;
        }
        
        // Set test title
        const testTitle = document.getElementById('test-title');
        if (testTitle) {
            testTitle.textContent = test.name;
        }
        
        this.questions = [...test.questions];
        this.questions.sort((a, b) => a.id - b.id);
        this.userAnswers = new Array(this.questions.length).fill(null);
        this.currentQuestion = 0;
        this.renderQuestion();
        this.setupEventListeners();
        this.updateProgress();
    },
    
    renderQuestion: function() {
        // Make sure currentQuestion is within bounds
        this.currentQuestion = Math.max(0, Math.min(this.currentQuestion, this.questions.length - 1));
        
        const question = this.questions[this.currentQuestion];
        if (!question) return;
        
        // Show question number (use ID for display)
        document.getElementById('question-number').textContent = question.id;
        
        // Render options
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('button');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.onclick = () => this.selectAnswer(index);
            optionsContainer.appendChild(optionElement);
        });
        
        // Update navigation buttons
        document.getElementById('prev-question').disabled = this.currentQuestion === 0;
        document.getElementById('next-question').disabled = this.currentQuestion === this.questions.length - 1;
        
        // Reset feedback
        const feedback = document.getElementById('feedback');
        feedback.style.display = 'none';
        feedback.textContent = '';
        feedback.className = 'feedback';

        // If answered already, restore feedback
        if (this.userAnswers[this.currentQuestion] !== null) {
            this.checkAnswer(this.userAnswers[this.currentQuestion]);
        } else {
            // Enable pointer events for new questions
            const options = document.querySelectorAll('.option');
            options.forEach(opt => {
                opt.style.pointerEvents = 'auto';
            });
        }
    },
    
    selectAnswer: function(optionIndex) {
        const options = document.querySelectorAll('.option');
        options.forEach(opt => opt.classList.remove('selected'));
        options[optionIndex].classList.add('selected');
        
        this.userAnswers[this.currentQuestion] = optionIndex;
        this.checkAnswer(optionIndex);
    },
    
    checkAnswer: function(selectedIndex) {
        const question = this.questions[this.currentQuestion];
        const feedback = document.getElementById('feedback');
        const options = document.querySelectorAll('.option');
        
        // Reset all options first
        options.forEach(opt => {
            opt.classList.remove('selected', 'correct', 'incorrect', 'correct-answer');
        });
        
        // Mark the selected option
        options[selectedIndex].classList.add('selected');
        
        if (selectedIndex === question.answer) {
            feedback.textContent = '正解です！ ' + question.explanation;
            feedback.className = 'feedback correct';
            options[selectedIndex].classList.add('correct');
        } else {
            feedback.textContent = '不正解です。正解は ' + 
                String.fromCharCode(65 + question.answer) + ' です。' + 
                question.explanation;
            feedback.className = 'feedback incorrect';
            options[selectedIndex].classList.add('incorrect');
            // Show the correct answer
            options[question.answer].classList.add('correct-answer');
        }
        feedback.style.display = 'block';
        
        // Disable further selection for this question
        options.forEach(opt => {
            opt.style.pointerEvents = 'none';
        });

        // Update progress after answering
        this.userAnswers[this.currentQuestion] = selectedIndex;
        this.updateProgress();
    },
    
    updateProgress: function() {
        const progressElement = document.getElementById('progress');
        if (!progressElement) return;
        
        const answered = this.userAnswers.filter(a => a !== null).length;
        const total = this.questions.length;
        const score = this.calculateScore();
        
        progressElement.textContent = `進捗: ${answered}/${total}問 (正答率: ${score}%)`;
        
        // Show completion message if all questions are answered
        if (answered === total) {
            const completionMessage = document.createElement('div');
            completionMessage.className = 'completion-message';
            completionMessage.innerHTML = `
                <h3>お疲れ様でした！</h3>
                <p>全${total}問中、${score}%正解しました！</p>
                <p>間違えた問題を復習しましょう。</p>
            `;
            
            const feedback = document.getElementById('feedback');
            feedback.parentNode.insertBefore(completionMessage, feedback.nextSibling);
        }
    },
    
    calculateScore: function() {
        const correct = this.userAnswers.reduce((count, answer, index) => {
            return count + (answer === this.questions[index]?.answer ? 1 : 0);
        }, 0);
        return Math.round((correct / this.questions.length) * 100) || 0;
    },
    
    nextQuestion: function() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.renderQuestion();
        }
    },
    
    prevQuestion: function() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.renderQuestion();
        }
    },
    
    jumpToQuestion: function(questionNumber) {
        const targetId = parseInt(questionNumber, 10);
        if (isNaN(targetId) || targetId < 1 || targetId > this.questions.length) return;
        
        const questionIndex = this.questions.findIndex(q => q.id === targetId);
        if (questionIndex !== -1) {
            this.currentQuestion = questionIndex;
            this.renderQuestion();
            document.getElementById('question-input').value = '';
        }
    },
    
    setupEventListeners: function() {
        if (this._eventsSet) return;
        this._eventsSet = true;

        document.getElementById('next-question').addEventListener('click', () => this.nextQuestion());
        document.getElementById('prev-question').addEventListener('click', () => this.prevQuestion());
        
        const jumpButton = document.getElementById('jump-question');
        const questionInput = document.getElementById('question-input');
        
        jumpButton.addEventListener('click', () => {
            this.jumpToQuestion(questionInput.value);
        });
        
        questionInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.jumpToQuestion(questionInput.value);
            }
        });

        // Add event listener for End Exam button
        document.getElementById('end-exam').addEventListener('click', () => this.showResults());
        
        // Add event listener for Back to Main Menu button
        document.getElementById('back-to-main').addEventListener('click', () => {
            if (confirm('メインメニューに戻ります。進捗は保存されます。よろしいですか？')) {
                document.getElementById('past-exams-container').style.display = 'none';
                document.getElementById('mode-selection-container').style.display = 'block';
            }
        });
    },

    showResults: function() {
        const answered = this.userAnswers.filter(a => a !== null).length;
        const total = this.questions.length;
        const score = this.calculateScore();

        // Create results modal
        const modal = document.createElement('div');
        modal.className = 'results-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h2>試験終了</h2>
                <div class="results-summary">
                    <p>回答済み: <strong>${answered}/${total}問</strong></p>
                    <p>正答率: <strong>${score}%</strong></p>
                    <p>スコア: <strong>${Math.round((score / 100) * 1000)}点</strong></p>
                </div>
                <div class="mistakes-review" id="mistakes-review">
                    <h3>間違えた問題の確認</h3>
                    <div class="mistakes-list">
                        ${this.questions.map((q, index) => {
                            const userAnswer = this.userAnswers[index];
                            if (userAnswer === null) return '';
                            
                            const isCorrect = userAnswer === q.answer;
                            const correctAnswer = q.options[q.answer];
                            const userAnswerText = q.options[userAnswer];
                            
                            return `
                                <div class="question-review ${isCorrect ? 'correct' : 'incorrect'}" data-question="${index}">
                                    <div class="question-header">
                                        <span class="question-number">問${q.id}</span>
                                        <span class="result-badge">
                                            ${isCorrect ? '正解' : '不正解'}
                                        </span>
                                    </div>
                                    ${!isCorrect ? `
                                        <div class="answer-comparison">
                                            <div>あなたの回答: <span class="user-answer">${userAnswerText}</span></div>
                                            <div>正解: <span class="correct-answer">${correctAnswer}</span></div>
                                        </div>
                                        <div class="explanation">${q.explanation}</div>
                                    ` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                <div class="modal-buttons">
                    <button id="review-answers" class="modal-button">回答を確認する</button>
                    <button id="back-to-modes-from-results" class="modal-button secondary">モード選択に戻る</button>
                </div>
            </div>
        `;

        // Add to DOM
        document.body.appendChild(modal);

        // Add event listeners for modal buttons
        modal.querySelector('#review-answers').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#back-to-modes-from-results').addEventListener('click', () => {
            document.getElementById('past-exams-container').style.display = 'none';
            document.getElementById('mode-selection-container').style.display = 'block';
            modal.remove();
        });

        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }
};

// Initialize past exams when the page loads
window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('past-exams-container')) {
        pastExamData.init();
    }
});
