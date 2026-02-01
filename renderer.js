// Mock Interview Application Logic

class MockInterviewApp {
  constructor() {
    this.questions = {
      technical: [
        "Explain the difference between let, const, and var in JavaScript.",
        "What is the time complexity of binary search?",
        "How would you implement a REST API?",
        "Explain the concept of closures in programming.",
        "What are the SOLID principles in software development?"
      ],
      behavioral: [
        "Tell me about a time you faced a challenging problem at work.",
        "Describe a situation where you had to work with a difficult team member.",
        "How do you handle tight deadlines and pressure?",
        "Give an example of when you showed leadership.",
        "Tell me about a time you failed and what you learned from it."
      ],
      general: [
        "Why do you want to work for our company?",
        "Where do you see yourself in 5 years?",
        "What are your greatest strengths and weaknesses?",
        "Why are you leaving your current job?",
        "What motivates you in your work?"
      ]
    };
    
    this.currentCategory = 'technical';
    this.timePerQuestion = 3;
    this.currentQuestionIndex = 0;
    this.timer = null;
    this.timeLeft = 0;
    this.isRecording = false;
    this.responses = [];
    
    this.initializeElements();
    this.bindEvents();
  }

  initializeElements() {
    this.setupScreen = document.getElementById('setup-screen');
    this.interviewScreen = document.getElementById('interview-screen');
    this.resultsScreen = document.getElementById('results-screen');
    this.categorySelect = document.getElementById('category-select');
    this.timeSelect = document.getElementById('time-select');
    this.startBtn = document.getElementById('start-btn');
    this.timerDisplay = document.getElementById('timer');
    this.questionDisplay = document.getElementById('question');
    this.recordBtn = document.getElementById('record-btn');
    this.nextBtn = document.getElementById('next-btn');
    this.endBtn = document.getElementById('end-btn');
    this.recordingStatus = document.getElementById('recording-status');
    this.questionCounter = document.getElementById('question-counter');
    this.progressBar = document.getElementById('progress-bar');
    this.resultsSummary = document.getElementById('results-summary');
    this.restartBtn = document.getElementById('restart-btn');
  }

  bindEvents() {
    this.startBtn.addEventListener('click', () => this.startInterview());
    this.recordBtn.addEventListener('click', () => this.toggleRecording());
    this.nextBtn.addEventListener('click', () => this.nextQuestion());
    this.endBtn.addEventListener('click', () => this.endInterview());
    this.restartBtn.addEventListener('click', () => this.restart());
  }

  startInterview() {
    this.currentCategory = this.categorySelect.value;
    this.timePerQuestion = parseInt(this.timeSelect.value);
    this.currentQuestionIndex = 0;
    this.responses = [];
    
    this.setupScreen.classList.add('hidden');
    this.interviewScreen.classList.remove('hidden');
    
    this.loadQuestion();
    this.startTimer();
  }

  loadQuestion() {
    const questions = this.questions[this.currentCategory];
    const question = questions[this.currentQuestionIndex];
    
    this.questionDisplay.textContent = question;
    this.questionCounter.textContent = `Question ${this.currentQuestionIndex + 1} of ${questions.length}`;
    
    const progress = ((this.currentQuestionIndex + 1) / questions.length) * 100;
    this.progressBar.style.width = `${progress}%`;
    
    this.nextBtn.disabled = true;
    this.isRecording = false;
    this.recordBtn.textContent = '🎤 Start Recording';
    this.recordBtn.className = 'btn btn-success';
    this.recordingStatus.classList.add('hidden');
  }

  startTimer() {
    this.timeLeft = this.timePerQuestion * 60;
    this.updateTimerDisplay();
    
    this.timer = setInterval(() => {
      this.timeLeft--;
      this.updateTimerDisplay();
      
      if (this.timeLeft <= 0) {
        this.timeUp();
      }
    }, 1000);
  }

  updateTimerDisplay() {
    const minutes = Math.floor(this.timeLeft / 60);
    const seconds = this.timeLeft % 60;
    this.timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    if (this.timeLeft <= 30) {
      this.timerDisplay.style.color = '#dc3545';
    } else {
      this.timerDisplay.style.color = '#28a745';
    }
  }

  toggleRecording() {
    if (!this.isRecording) {
      this.startRecording();
    } else {
      this.stopRecording();
    }
  }

  startRecording() {
    this.isRecording = true;
    this.recordBtn.textContent = '⏹️ Stop Recording';
    this.recordBtn.className = 'btn btn-danger';
    this.recordingStatus.classList.remove('hidden');
    
    // Simulate recording start
    console.log('Recording started for question:', this.currentQuestionIndex + 1);
  }

  stopRecording() {
    this.isRecording = false;
    this.recordBtn.textContent = '🎤 Start Recording';
    this.recordBtn.className = 'btn btn-success';
    this.recordingStatus.classList.add('hidden');
    this.nextBtn.disabled = false;
    
    // Save response
    this.responses.push({
      question: this.questions[this.currentCategory][this.currentQuestionIndex],
      timeUsed: (this.timePerQuestion * 60) - this.timeLeft,
      completed: true
    });
    
    console.log('Recording stopped and response saved');
  }

  timeUp() {
    clearInterval(this.timer);
    
    if (this.isRecording) {
      this.stopRecording();
    } else {
      // Mark as incomplete if not recorded
      this.responses.push({
        question: this.questions[this.currentCategory][this.currentQuestionIndex],
        timeUsed: this.timePerQuestion * 60,
        completed: false
      });
      this.nextBtn.disabled = false;
    }
    
    alert('Time\'s up for this question!');
  }

  nextQuestion() {
    clearInterval(this.timer);
    this.currentQuestionIndex++;
    
    if (this.currentQuestionIndex >= this.questions[this.currentCategory].length) {
      this.showResults();
    } else {
      this.loadQuestion();
      this.startTimer();
    }
  }

  endInterview() {
    if (confirm('Are you sure you want to end the interview?')) {
      clearInterval(this.timer);
      this.showResults();
    }
  }

  showResults() {
    this.interviewScreen.classList.add('hidden');
    this.resultsScreen.classList.remove('hidden');
    
    const completedQuestions = this.responses.filter(r => r.completed).length;
    const totalTime = this.responses.reduce((sum, r) => sum + r.timeUsed, 0);
    const avgTime = totalTime / this.responses.length;
    
    this.resultsSummary.innerHTML = `
      <h3>Interview Summary</h3>
      <p><strong>Category:</strong> ${this.currentCategory.charAt(0).toUpperCase() + this.currentCategory.slice(1)}</p>
      <p><strong>Questions Answered:</strong> ${completedQuestions} / ${this.responses.length}</p>
      <p><strong>Average Response Time:</strong> ${Math.round(avgTime)} seconds</p>
      <p><strong>Completion Rate:</strong> ${Math.round((completedQuestions / this.responses.length) * 100)}%</p>
      <br>
      <h4>Tips for Improvement:</h4>
      <ul>
        <li>Practice speaking clearly and concisely</li>
        <li>Structure your answers using the STAR method (Situation, Task, Action, Result)</li>
        <li>Prepare examples from your experience beforehand</li>
        <li>Practice with a timer to improve your pacing</li>
      </ul>
    `;
  }

  restart() {
    this.resultsScreen.classList.add('hidden');
    this.setupScreen.classList.remove('hidden');
    clearInterval(this.timer);
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new MockInterviewApp();
});