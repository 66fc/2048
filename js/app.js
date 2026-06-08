const App = {
    currentUser: null,
    currentLanguage: 'en',
    currentCourse: null,
    currentLesson: null,
    currentModule: null,
    learnedWords: [],
    completedLessons: [],
    achievements: [],
    flashcards: [],
    quizQuestions: [],
    speakingExercises: [],
    listeningExercises: [],

    init() {
        this.loadMockData();
        this.setupEventListeners();
        this.checkAuth();
        this.render();
    },

    loadMockData() {
        this.languages = [
            { id: 'en', name: '英语', flag: '🇺🇸', courses: ['入门课程', '初级课程', '中级课程', '高级课程'] },
            { id: 'ja', name: '日语', flag: '🇯🇵', courses: ['五十音图', '初级日语', '中级日语', '商务日语'] },
            { id: 'ko', name: '韩语', flag: '🇰🇷', courses: ['韩语入门', '初级韩语', '中级韩语', 'TOPIK备考'] }
        ];

        this.courses = {
            en: [
                { id: 'en-basic', name: '英语入门', level: '入门', description: '从零开始学习英语基础', lessons: 12, progress: 60, image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400' },
                { id: 'en-easy', name: '初级英语', level: '初级', description: '掌握日常对话和基础语法', lessons: 24, progress: 30, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400' },
                { id: 'en-medium', name: '中级英语', level: '中级', description: '提升听说读写综合能力', lessons: 36, progress: 10, image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400' },
                { id: 'en-advanced', name: '高级英语', level: '高级', description: '精通商务英语和学术英语', lessons: 48, progress: 0, image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400' }
            ],
            ja: [
                { id: 'ja-hiragana', name: '五十音图', level: '入门', description: '学习日语基础发音', lessons: 10, progress: 80, image: 'https://images.unsplash.com/photo-1544551763-d76694265947?w=400' },
                { id: 'ja-basic', name: '初级日语', level: '初级', description: '掌握日常日语对话', lessons: 20, progress: 45, image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=400' },
                { id: 'ja-medium', name: '中级日语', level: '中级', description: '提升日语综合能力', lessons: 30, progress: 20, image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400' },
                { id: 'ja-business', name: '商务日语', level: '高级', description: '商务场景日语应用', lessons: 25, progress: 0, image: 'https://images.unsplash.com/photo-1544551763-d76694265947?w=400' }
            ],
            ko: [
                { id: 'ko-basic', name: '韩语入门', level: '入门', description: '学习韩文基础和发音', lessons: 10, progress: 70, image: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400' },
                { id: 'ko-easy', name: '初级韩语', level: '初级', description: '掌握日常韩语对话', lessons: 20, progress: 35, image: 'https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?w=400' },
                { id: 'ko-medium', name: '中级韩语', level: '中级', description: '提升韩语综合能力', lessons: 30, progress: 15, image: 'https://images.unsplash.com/photo-1544551763-d76694265947?w=400' },
                { id: 'ko-topik', name: 'TOPIK备考', level: '高级', description: '备考韩语能力考试', lessons: 35, progress: 0, image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400' }
            ]
        };

        this.lessons = {
            'en-basic': [
                { id: 1, name: '问候与自我介绍', type: 'speaking', duration: 15, completed: true },
                { id: 2, name: '数字与时间', type: 'vocabulary', duration: 12, completed: true },
                { id: 3, name: '日常物品', type: 'vocabulary', duration: 10, completed: true },
                { id: 4, name: '现在进行时', type: 'grammar', duration: 18, completed: false },
                { id: 5, name: '家庭与朋友', type: 'listening', duration: 15, completed: false },
                { id: 6, name: '购物对话', type: 'speaking', duration: 14, completed: false },
                { id: 7, name: '一般现在时', type: 'grammar', duration: 20, completed: false },
                { id: 8, name: '餐厅用语', type: 'speaking', duration: 16, completed: false },
                { id: 9, name: '天气与季节', type: 'vocabulary', duration: 12, completed: false },
                { id: 10, name: '过去时态', type: 'grammar', duration: 22, completed: false },
                { id: 11, name: '旅行词汇', type: 'vocabulary', duration: 14, completed: false },
                { id: 12, name: '综合测试', type: 'quiz', duration: 30, completed: false }
            ]
        };

        this.flashcards = [
            { word: 'Hello', meaning: '你好', type: '问候语', example: 'Hello, how are you?' },
            { word: 'Goodbye', meaning: '再见', type: '问候语', example: 'Goodbye, see you tomorrow!' },
            { word: 'Thank you', meaning: '谢谢', type: '礼貌用语', example: 'Thank you for your help.' },
            { word: 'Please', meaning: '请', type: '礼貌用语', example: 'Please sit down.' },
            { word: 'Yes', meaning: '是', type: '回答', example: 'Yes, I agree.' },
            { word: 'No', meaning: '不是', type: '回答', example: 'No, thank you.' },
            { word: 'Water', meaning: '水', type: '名词', example: 'I need some water.' },
            { word: 'Food', meaning: '食物', type: '名词', example: 'I love this food.' },
            { word: 'Happy', meaning: '快乐的', type: '形容词', example: 'I am very happy.' },
            { word: 'Sad', meaning: '悲伤的', type: '形容词', example: 'He looks sad today.' }
        ];

        this.quizQuestions = [
            { question: 'What is the correct past tense of "go"?', options: ['goed', 'went', 'goned', 'go'], answer: 1 },
            { question: 'Choose the correct sentence:', options: ['He is go to school', 'He goes to school', 'He go to school', 'He going to school'], answer: 1 },
            { question: 'What does "beautiful" mean?', options: ['ugly', 'pretty', 'sad', 'angry'], answer: 1 },
            { question: 'Which sentence is correct?', options: ['I have a apple', 'I have an apple', 'I have the apple', 'I have apple'], answer: 1 },
            { question: 'What is the plural of "child"?', options: ['childs', 'childrens', 'children', 'childes'], answer: 2 }
        ];

        this.speakingExercises = [
            { id: 1, text: 'Hello, my name is [Your Name].', hint: '介绍你自己' },
            { id: 2, text: 'I am learning English because I want to travel.', hint: '说明学习英语的原因' },
            { id: 3, text: 'What is your favorite food?', hint: '回答关于食物的问题' },
            { id: 4, text: 'The weather is very nice today.', hint: '描述天气' },
            { id: 5, text: 'I usually go to school by bus.', hint: '描述日常通勤' }
        ];

        this.listeningExercises = [
            { id: 1, text: 'Hello, how are you?', options: ['你好吗？', '再见', '谢谢', '请坐'], answer: 0 },
            { id: 2, text: 'I love learning English.', options: ['我讨厌英语', '我喜欢学英语', '我在学校', '我很忙'], answer: 1 },
            { id: 3, text: 'What time is it?', options: ['几点了？', '你好', '谢谢', '再见'], answer: 0 },
            { id: 4, text: 'Please pass the water.', options: ['请喝水', '请递下水', '请坐下', '请离开'], answer: 1 },
            { id: 5, text: 'Nice to meet you.', options: ['很高兴见到你', '再见', '谢谢', '你好'], answer: 0 }
        ];

        this.achievements = [
            { id: 1, name: '初学者', description: '完成第一节课', icon: '🌱', unlocked: true },
            { id: 2, name: '词汇达人', description: '学习50个单词', icon: '📚', unlocked: true },
            { id: 3, name: '连续七天', description: '连续学习7天', icon: '🔥', unlocked: true },
            { id: 4, name: '语法大师', description: '完成所有语法练习', icon: '✨', unlocked: false },
            { id: 5, name: '口语高手', description: '完成10次口语练习', icon: '🎤', unlocked: false },
            { id: 6, name: '听力专家', description: '完成所有听力练习', icon: '👂', unlocked: false },
            { id: 7, name: '全能学者', description: '完成所有课程', icon: '🏆', unlocked: false },
            { id: 8, name: '分享达人', description: '在社区分享10次', icon: '💬', unlocked: false }
        ];

        this.communityPosts = [
            { id: 1, author: '李明', avatar: 'L', content: '今天学习了50个英语单词，感觉收获满满！大家一起加油！💪', time: '2小时前', likes: 12, comments: 3 },
            { id: 2, author: '王芳', avatar: 'W', content: '有没有一起备考日语N2的小伙伴？可以互相督促学习！', time: '5小时前', likes: 28, comments: 8 },
            { id: 3, author: '张伟', avatar: 'Z', content: '分享一个学习韩语的小技巧：多看韩剧学发音！🎬', time: '昨天', likes: 45, comments: 15 },
            { id: 4, author: '陈静', avatar: 'C', content: '终于完成了英语初级课程！接下来要挑战中级了！🎉', time: '昨天', likes: 33, comments: 12 },
            { id: 5, author: '刘洋', avatar: 'L', content: '学习语言最重要的是坚持，每天进步一点点就好！', time: '2天前', likes: 67, comments: 20 }
        ];

        this.leaderboard = [
            { rank: 1, name: '学霸小明', points: 5800, avatar: '明' },
            { rank: 2, name: '语言达人', points: 4200, avatar: '达' },
            { rank: 3, name: '努力学习', points: 3800, avatar: '努' },
            { rank: 4, name: '李华', points: 3200, avatar: '华' },
            { rank: 5, name: '英语爱好者', points: 2800, avatar: '英' },
            { rank: 6, name: '日语学习者', points: 2500, avatar: '日' },
            { rank: 7, name: '韩语萌新', points: 2100, avatar: '韩' },
            { rank: 8, name: '语言小白', points: 1800, avatar: '白' }
        ];

        this.pathways = [
            { id: 1, name: '日常交流', description: '适合想快速掌握日常对话的学习者', duration: '4周', lessons: 20, recommended: true },
            { id: 2, name: '商务英语', description: '提升职场英语能力', duration: '6周', lessons: 30, recommended: false },
            { id: 3, name: '考试备考', description: '针对各类语言考试的专项训练', duration: '8周', lessons: 40, recommended: false },
            { id: 4, name: '兴趣学习', description: '通过影视、音乐学习语言', duration: '3周', lessons: 15, recommended: false }
        ];
    },

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            const target = e.target;
            
            if (target.closest('.language-card')) {
                const langId = target.closest('.language-card').dataset.lang;
                this.selectLanguage(langId);
            }
            
            if (target.closest('.course-card')) {
                const courseId = target.closest('.course-card').dataset.course;
                this.openCourse(courseId);
            }
            
            if (target.closest('.lesson-item')) {
                const lessonId = parseInt(target.closest('.lesson-item').dataset.lesson);
                this.openLesson(lessonId);
            }
            
            if (target.closest('.word-action-btn')) {
                const action = target.closest('.word-action-btn').dataset.action;
                this.handleWordAction(action);
            }
            
            if (target.closest('.quiz-option')) {
                const optionIndex = parseInt(target.closest('.quiz-option').dataset.index);
                this.selectQuizOption(optionIndex);
            }
            
            if (target.closest('.modal-close')) {
                this.closeModal();
            }
            
            if (target.closest('.btn-login')) {
                this.showLoginModal();
            }
            
            if (target.closest('.btn-register')) {
                this.showRegisterModal();
            }
            
            if (target.closest('.btn-submit-login')) {
                this.login();
            }
            
            if (target.closest('.btn-submit-register')) {
                this.register();
            }
            
            if (target.closest('.btn-logout')) {
                this.logout();
            }
            
            if (target.closest('.tab-item')) {
                const tabId = target.closest('.tab-item').dataset.tab;
                this.switchTab(tabId);
            }
            
            if (target.closest('.nav-links a')) {
                e.preventDefault();
                const page = target.closest('a').dataset.page;
                this.navigateTo(page);
            }
            
            if (target.closest('.pathway-card')) {
                const pathwayId = target.closest('.pathway-card').dataset.pathway;
                this.selectPathway(pathwayId);
            }
        });

        document.getElementById('word-card')?.addEventListener('click', () => {
            this.flipWordCard();
        });

        document.getElementById('speaking-start')?.addEventListener('click', () => {
            this.startSpeaking();
        });
    },

    checkAuth() {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }
    },

    login() {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        if (email && password) {
            this.currentUser = { email, name: email.split('@')[0] };
            localStorage.setItem('user', JSON.stringify(this.currentUser));
            this.closeModal();
            this.render();
            this.showFlashMessage('登录成功！欢迎回来！', 'success');
        } else {
            this.showFlashMessage('请输入邮箱和密码', 'error');
        }
    },

    register() {
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        
        if (name && email && password) {
            this.currentUser = { email, name };
            localStorage.setItem('user', JSON.stringify(this.currentUser));
            this.closeModal();
            this.render();
            this.showFlashMessage('注册成功！欢迎加入！', 'success');
        } else {
            this.showFlashMessage('请填写所有字段', 'error');
        }
    },

    logout() {
        this.currentUser = null;
        localStorage.removeItem('user');
        this.render();
        this.showFlashMessage('已退出登录', 'success');
    },

    showLoginModal() {
        document.getElementById('login-modal').classList.add('show');
    },

    showRegisterModal() {
        document.getElementById('register-modal').classList.add('show');
    },

    closeModal() {
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.classList.remove('show');
        });
    },

    showFlashMessage(message, type) {
        const flashDiv = document.createElement('div');
        flashDiv.className = `flash-message flash-${type}`;
        flashDiv.innerHTML = `<span>${message}</span>`;
        document.body.insertBefore(flashDiv, document.body.firstChild);
        
        setTimeout(() => {
            flashDiv.remove();
        }, 3000);
    },

    selectLanguage(langId) {
        this.currentLanguage = langId;
        this.currentCourse = null;
        this.render();
    },

    openCourse(courseId) {
        this.currentCourse = courseId;
        this.render();
    },

    openLesson(lessonId) {
        const lessons = this.lessons[this.currentCourse] || [];
        const lesson = lessons.find(l => l.id === lessonId);
        if (lesson) {
            this.currentLesson = lesson;
            this.currentModule = lesson.type;
            this.render();
        }
    },

    flipWordCard() {
        const card = document.getElementById('word-card-inner');
        if (card) {
            card.classList.toggle('flipped');
        }
    },

    currentWordIndex: 0,
    handleWordAction(action) {
        const currentWord = this.flashcards[this.currentWordIndex];
        if (action === 'good') {
            if (!this.learnedWords.includes(currentWord.word)) {
                this.learnedWords.push(currentWord.word);
            }
        }
        
        this.currentWordIndex = (this.currentWordIndex + 1) % this.flashcards.length;
        const card = document.getElementById('word-card-inner');
        if (card) {
            card.classList.remove('flipped');
        }
        this.renderFlashcards();
    },

    currentQuizIndex: 0,
    quizScore: 0,
    selectQuizOption(index) {
        const question = this.quizQuestions[this.currentQuizIndex];
        const options = document.querySelectorAll('.quiz-option');
        
        options.forEach((opt, i) => {
            opt.classList.remove('selected', 'correct', 'incorrect');
            if (i === question.answer) {
                opt.classList.add('correct');
            } else if (i === index && i !== question.answer) {
                opt.classList.add('incorrect');
            }
        });
        
        if (index === question.answer) {
            this.quizScore++;
        }
        
        setTimeout(() => {
            if (this.currentQuizIndex < this.quizQuestions.length - 1) {
                this.currentQuizIndex++;
                this.renderQuiz();
            } else {
                this.showQuizResult();
            }
        }, 1500);
    },

    showQuizResult() {
        const percentage = Math.round((this.quizScore / this.quizQuestions.length) * 100);
        alert(`测验完成！得分：${this.quizScore}/${this.quizQuestions.length} (${percentage}%)`);
        this.currentQuizIndex = 0;
        this.quizScore = 0;
        this.currentLesson = null;
        this.currentModule = null;
        this.render();
    },

    startSpeaking() {
        const area = document.getElementById('speaking-area');
        area.classList.toggle('active');
        
        if (area.classList.contains('active')) {
            setTimeout(() => {
                area.classList.remove('active');
                this.showFlashMessage('录音完成！发音很棒！', 'success');
            }, 3000);
        }
    },

    currentListeningIndex: 0,
    selectListeningAnswer(index) {
        const exercise = this.listeningExercises[this.currentListeningIndex];
        const options = document.querySelectorAll('.listening-option');
        
        options.forEach((opt, i) => {
            opt.classList.remove('selected', 'correct', 'incorrect');
            if (i === exercise.answer) {
                opt.classList.add('correct');
            } else if (i === index && i !== exercise.answer) {
                opt.classList.add('incorrect');
            }
        });
        
        setTimeout(() => {
            if (this.currentListeningIndex < this.listeningExercises.length - 1) {
                this.currentListeningIndex++;
                this.renderListening();
            } else {
                alert('听力练习完成！');
                this.currentListeningIndex = 0;
                this.currentLesson = null;
                this.currentModule = null;
                this.render();
            }
        }, 1500);
    },

    switchTab(tabId) {
        document.querySelectorAll('.tab-item').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.style.display = 'none';
        });
        document.getElementById(`${tabId}-content`).style.display = 'block';
    },

    navigateTo(page) {
        this.currentModule = page;
        this.currentCourse = null;
        this.currentLesson = null;
        this.render();
    },

    selectPathway(pathwayId) {
        const pathway = this.pathways.find(p => p.id === parseInt(pathwayId));
        if (pathway) {
            alert(`开始学习「${pathway.name}」路径！预计用时 ${pathway.duration}`);
        }
    },

    render() {
        this.renderNav();
        this.renderContent();
    },

    renderNav() {
        const nav = document.getElementById('nav-container');
        if (!nav) return;
        
        let userSection = '';
        if (this.currentUser) {
            userSection = `
                <div class="user-menu">
                    <span>欢迎, ${this.currentUser.name}</span>
                    <div class="avatar">${this.currentUser.name.charAt(0).toUpperCase()}</div>
                    <button class="btn btn-secondary btn-logout">退出</button>
                </div>
            `;
        } else {
            userSection = `
                <div class="user-menu">
                    <button class="btn btn-outline btn-login">登录</button>
                    <button class="btn btn-primary btn-register">注册</button>
                </div>
            `;
        }
        
        nav.innerHTML = `
            <div class="nav-content">
                <a href="#" class="nav-brand" data-page="home">PolyLingual</a>
                <div class="nav-links">
                    <a href="#" data-page="home" ${this.currentModule === 'home' || !this.currentModule ? 'class="active"' : ''}>首页</a>
                    <a href="#" data-page="courses" ${this.currentModule === 'courses' ? 'class="active"' : ''}>课程</a>
                    <a href="#" data-page="learning" ${this.currentModule === 'learning' ? 'class="active"' : ''}>学习</a>
                    <a href="#" data-page="progress" ${this.currentModule === 'progress' ? 'class="active"' : ''}>进度</a>
                    <a href="#" data-page="community" ${this.currentModule === 'community' ? 'class="active"' : ''}>社区</a>
                </div>
                ${userSection}
            </div>
        `;
    },

    renderContent() {
        const content = document.getElementById('content-container');
        if (!content) return;
        
        if (!this.currentUser) {
            content.innerHTML = this.renderWelcomePage();
            return;
        }
        
        if (this.currentLesson && this.currentModule) {
            content.innerHTML = this.renderLearningModule();
            return;
        }
        
        if (this.currentCourse) {
            content.innerHTML = this.renderCourseDetail();
            return;
        }
        
        switch (this.currentModule) {
            case 'courses':
                content.innerHTML = this.renderCoursesPage();
                break;
            case 'learning':
                content.innerHTML = this.renderLearningPage();
                break;
            case 'progress':
                content.innerHTML = this.renderProgressPage();
                break;
            case 'community':
                content.innerHTML = this.renderCommunityPage();
                break;
            default:
                content.innerHTML = this.renderHomePage();
        }
    },

    renderWelcomePage() {
        return `
            <div class="container mt-6">
                <div class="card text-center" style="padding: 4rem 2rem;">
                    <h1 class="text-2xl font-bold mb-4">欢迎来到 PolyLingual</h1>
                    <p class="text-gray mb-6">沉浸式多语种学习平台，开启你的语言之旅</p>
                    <div class="grid grid-cols-3 gap-4 mb-6">
                        ${this.languages.map(lang => `
                            <div class="language-card" data-lang="${lang.id}">
                                <span style="font-size: 3rem;">${lang.flag}</span>
                                <h3>${lang.name}</h3>
                                <p class="text-sm text-gray">${lang.courses.length}门课程</p>
                            </div>
                        `).join('')}
                    </div>
                    <div>
                        <button class="btn btn-primary btn-login mr-2">登录开始学习</button>
                        <button class="btn btn-secondary btn-register">注册账号</button>
                    </div>
                </div>
            </div>
        `;
    },

    renderHomePage() {
        const lang = this.languages.find(l => l.id === this.currentLanguage);
        const course = this.courses[this.currentLanguage]?.[0];
        
        return `
            <div class="container mt-6">
                <div class="grid grid-cols-4 gap-4 mb-6">
                    <div class="stats-card">
                        <div class="stats-value">${this.learnedWords.length}</div>
                        <div class="stats-label">已学单词</div>
                    </div>
                    <div class="stats-card">
                        <div class="stats-value">${this.completedLessons.length}</div>
                        <div class="stats-label">已完成课程</div>
                    </div>
                    <div class="stats-card">
                        <div class="stats-value">7</div>
                        <div class="stats-label">连续学习天数</div>
                    </div>
                    <div class="stats-card">
                        <div class="stats-value">${this.achievements.filter(a => a.unlocked).length}/${this.achievements.length}</div>
                        <div class="stats-label">成就解锁</div>
                    </div>
                </div>

                <h2 class="text-xl font-bold mb-4">继续学习</h2>
                <div class="card" style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), transparent);">
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="font-bold">${course?.name || '选择一门课程开始学习'}</h3>
                            <p class="text-sm text-gray">${course?.description}</p>
                            <div class="progress-bar mt-2" style="width: 200px;">
                                <div class="progress-fill" style="width: ${course?.progress || 0}%"></div>
                            </div>
                            <span class="text-sm text-gray mt-1">${course?.progress || 0}% 完成</span>
                        </div>
                        <button class="btn btn-primary" onclick="App.navigateTo('courses')">继续学习</button>
                    </div>
                </div>

                <h2 class="text-xl font-bold mt-6 mb-4">推荐学习路径</h2>
                <div class="grid grid-cols-2 gap-4">
                    ${this.pathways.map(pathway => `
                        <div class="pathway-card ${pathway.recommended ? 'recommended' : ''}" data-pathway="${pathway.id}">
                            ${pathway.recommended ? '<span class="badge recommended-badge">推荐</span>' : ''}
                            <div class="pathway-icon">🎯</div>
                            <h3 class="font-bold">${pathway.name}</h3>
                            <p class="text-sm text-gray">${pathway.description}</p>
                            <div class="flex justify-between mt-2 text-sm">
                                <span>⏱️ ${pathway.duration}</span>
                                <span>📚 ${pathway.lessons}节课</span>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <h2 class="text-xl font-bold mt-6 mb-4">今日学习目标</h2>
                <div class="card">
                    <div class="flex items-center justify-between mb-2">
                        <span>学习10个新单词</span>
                        <span class="check-icon">✓</span>
                    </div>
                    <div class="flex items-center justify-between mb-2">
                        <span>完成1节语法课程</span>
                        <span class="check-icon">✓</span>
                    </div>
                    <div class="flex items-center justify-between mb-2">
                        <span>口语练习5分钟</span>
                        <span>○</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span>听力训练10分钟</span>
                        <span>○</span>
                    </div>
                </div>
            </div>
        `;
    },

    renderCoursesPage() {
        const lang = this.languages.find(l => l.id === this.currentLanguage);
        const courses = this.courses[this.currentLanguage] || [];
        
        return `
            <div class="container mt-6">
                <div class="flex items-center justify-between mb-6">
                    <div>
                        <h1 class="text-2xl font-bold">${lang?.flag} ${lang?.name}课程</h1>
                        <p class="text-gray">选择适合你的课程开始学习</p>
                    </div>
                    <div class="flex gap-2">
                        ${this.languages.map(l => `
                            <button 
                                class="btn ${this.currentLanguage === l.id ? 'btn-primary' : 'btn-secondary'}"
                                onclick="App.selectLanguage('${l.id}')"
                            >
                                ${l.flag} ${l.name}
                            </button>
                        `).join('')}
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    ${courses.map(course => `
                        <div class="course-card" data-course="${course.id}">
                            <img src="${course.image}" alt="${course.name}" />
                            <div class="course-info">
                                <span class="badge ${this.getLevelBadgeClass(course.level)}">${course.level}</span>
                                <h3 class="course-title">${course.name}</h3>
                                <p class="text-sm text-gray">${course.description}</p>
                                <div class="flex justify-between items-center mt-2">
                                    <span class="text-sm">📚 ${course.lessons}节课</span>
                                    <span class="text-sm text-gray">进度: ${course.progress}%</span>
                                </div>
                                <div class="course-progress">
                                    <div class="progress-bar">
                                        <div class="progress-fill" style="width: ${course.progress}%"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    getLevelBadgeClass(level) {
        const classes = {
            '入门': 'badge-success',
            '初级': 'badge-primary',
            '中级': 'badge-warning',
            '高级': 'badge-error'
        };
        return classes[level] || 'badge-primary';
    },

    renderCourseDetail() {
        const lessons = this.lessons[this.currentCourse] || [];
        const course = this.courses[this.currentLanguage]?.find(c => c.id === this.currentCourse);
        
        return `
            <div class="container mt-6">
                <button class="btn btn-secondary mb-4" onclick="App.currentCourse = null; App.render();">← 返回课程列表</button>
                
                <div class="card mb-6">
                    <h1 class="text-xl font-bold mb-2">${course?.name}</h1>
                    <p class="text-gray mb-4">${course?.description}</p>
                    <div class="flex gap-4">
                        <span class="badge ${this.getLevelBadgeClass(course?.level || '')}">${course?.level}</span>
                        <span class="badge badge-primary">📚 ${course?.lessons}节课</span>
                        <span class="badge badge-success">🎯 ${course?.progress}% 完成</span>
                    </div>
                </div>

                <h2 class="text-lg font-bold mb-4">课程章节</h2>
                <div>
                    ${lessons.map((lesson, index) => {
                        const isLocked = index > 0 && !lessons[index - 1].completed;
                        return `
                            <div class="lesson-item ${lesson.completed ? 'completed' : ''} ${isLocked ? 'locked' : ''}" data-lesson="${lesson.id}">
                                <div class="flex items-center">
                                    <div class="lesson-icon ${lesson.completed ? 'completed' : isLocked ? 'locked' : 'pending'}">
                                        ${lesson.completed ? '✓' : isLocked ? '🔒' : index + 1}
                                    </div>
                                    <div>
                                        <div class="font-medium">${lesson.name}</div>
                                        <div class="text-sm text-gray">⏱️ ${lesson.duration}分钟 · ${this.getLessonTypeLabel(lesson.type)}</div>
                                    </div>
                                </div>
                                ${lesson.completed ? '<span class="check-icon">✓</span>' : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    getLessonTypeLabel(type) {
        const labels = {
            vocabulary: '词汇',
            grammar: '语法',
            speaking: '口语',
            listening: '听力',
            quiz: '测试'
        };
        return labels[type] || type;
    },

    renderLearningPage() {
        return `
            <div class="container mt-6">
                <h1 class="text-2xl font-bold mb-4">互动学习中心</h1>
                <div class="grid grid-cols-2 gap-4">
                    <div class="card" style="cursor: pointer;" onclick="App.currentModule = 'vocabulary'; App.render();">
                        <div class="flex items-center gap-4">
                            <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #8b5cf6); display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">📖</div>
                            <div>
                                <h3 class="font-bold text-lg">单词记忆</h3>
                                <p class="text-gray">通过闪卡学习和记忆新单词</p>
                            </div>
                        </div>
                    </div>
                    <div class="card" style="cursor: pointer;" onclick="App.currentModule = 'grammar'; App.render();">
                        <div class="flex items-center gap-4">
                            <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #10b981, #34d399); display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">📝</div>
                            <div>
                                <h3 class="font-bold text-lg">语法练习</h3>
                                <p class="text-gray">巩固语法知识，提升写作能力</p>
                            </div>
                        </div>
                    </div>
                    <div class="card" style="cursor: pointer;" onclick="App.currentModule = 'speaking'; App.render();">
                        <div class="flex items-center gap-4">
                            <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #f59e0b, #fbbf24); display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">🎤</div>
                            <div>
                                <h3 class="font-bold text-lg">口语跟读</h3>
                                <p class="text-gray">提升口语表达能力</p>
                            </div>
                        </div>
                    </div>
                    <div class="card" style="cursor: pointer;" onclick="App.currentModule = 'listening'; App.render();">
                        <div class="flex items-center gap-4">
                            <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #ef4444, #f87171); display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">👂</div>
                            <div>
                                <h3 class="font-bold text-lg">听力训练</h3>
                                <p class="text-gray">提高听力理解能力</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderLearningModule() {
        switch (this.currentModule) {
            case 'vocabulary':
            case 'quiz':
                return this.renderFlashcards();
            case 'grammar':
                return this.renderQuiz();
            case 'speaking':
                return this.renderSpeaking();
            case 'listening':
                return this.renderListening();
            default:
                return this.renderLearningPage();
        }
    },

    renderFlashcards() {
        const word = this.flashcards[this.currentWordIndex];
        
        return `
            <div class="container mt-6">
                <button class="btn btn-secondary mb-4" onclick="App.currentModule = 'learning'; App.render();">← 返回学习中心</button>
                
                <h1 class="text-xl font-bold mb-6 text-center">单词记忆</h1>
                
                <div class="word-card" id="word-card">
                    <div class="word-card-inner" id="word-card-inner">
                        <div class="word-card-front">
                            <div class="word-text">${word.word}</div>
                            <div class="word-type">${word.type}</div>
                        </div>
                        <div class="word-card-back">
                            <div class="word-meaning">${word.meaning}</div>
                            <div class="word-type" style="font-size: 0.875rem;">${word.example}</div>
                        </div>
                    </div>
                </div>
                
                <p class="text-center text-gray mt-4">点击卡片翻转查看释义</p>
                
                <div class="word-actions">
                    <button class="word-action-btn again" data-action="again">再想想</button>
                    <button class="word-action-btn hard" data-action="hard">困难</button>
                    <button class="word-action-btn good" data-action="good">认识</button>
                </div>
                
                <div class="mt-6 text-center">
                    <span class="text-gray">已学习 ${this.currentWordIndex + 1}/${this.flashcards.length} 个单词</span>
                </div>
            </div>
        `;
    },

    renderQuiz() {
        const question = this.quizQuestions[this.currentQuizIndex];
        
        return `
            <div class="container mt-6">
                <button class="btn btn-secondary mb-4" onclick="App.currentModule = 'learning'; App.render();">← 返回学习中心</button>
                
                <h1 class="text-xl font-bold mb-6">语法测验</h1>
                
                <div class="card mb-6">
                    <div class="text-lg font-medium mb-4">${this.currentQuizIndex + 1}. ${question.question}</div>
                    <div>
                        ${question.options.map((option, index) => `
                            <div class="quiz-option" data-index="${index}">
                                <span>${String.fromCharCode(65 + index)}. ${option}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="text-center">
                    <span class="text-gray">题目 ${this.currentQuizIndex + 1}/${this.quizQuestions.length} · 得分: ${this.quizScore}</span>
                </div>
            </div>
        `;
    },

    renderSpeaking() {
        const exercise = this.speakingExercises[Math.floor(Math.random() * this.speakingExercises.length)];
        
        return `
            <div class="container mt-6">
                <button class="btn btn-secondary mb-4" onclick="App.currentModule = 'learning'; App.render();">← 返回学习中心</button>
                
                <h1 class="text-xl font-bold mb-6">口语练习</h1>
                
                <div class="card mb-6">
                    <div class="text-center mb-4">
                        <div class="text-lg font-medium mb-2">🎯 跟读练习</div>
                        <div class="text-xl font-bold text-primary">${exercise.text}</div>
                        <div class="text-sm text-gray mt-2">💡 ${exercise.hint}</div>
                    </div>
                    
                    <div id="speaking-area" class="speaking-area">
                        <div class="speaking-icon">🎤</div>
                        <div class="text-lg font-medium">点击按钮开始录音</div>
                        <button id="speaking-start" class="btn btn-primary mt-4">开始录音</button>
                    </div>
                </div>
                
                <div class="grid grid-cols-3 gap-4">
                    ${this.speakingExercises.slice(0, 3).map(e => `
                        <div class="card text-center" style="cursor: pointer;">
                            <div class="text-gray text-sm">${e.text}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    renderListening() {
        const exercise = this.listeningExercises[this.currentListeningIndex];
        
        return `
            <div class="container mt-6">
                <button class="btn btn-secondary mb-4" onclick="App.currentModule = 'learning'; App.render();">← 返回学习中心</button>
                
                <h1 class="text-xl font-bold mb-6">听力训练</h1>
                
                <div class="card mb-6">
                    <div class="text-center mb-4">
                        <div class="text-lg font-medium mb-2">🎧 听音频选择正确答案</div>
                        <div class="text-xl font-bold">${exercise.text}</div>
                    </div>
                    
                    <audio class="listening-audio" controls>
                        <source src="" type="audio/mpeg">
                    </audio>
                    
                    <div>
                        ${exercise.options.map((option, index) => `
                            <div class="quiz-option listening-option" data-index="${index}" onclick="App.selectListeningAnswer(${index})">
                                <span>${String.fromCharCode(65 + index)}. ${option}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="text-center">
                    <span class="text-gray">题目 ${this.currentListeningIndex + 1}/${this.listeningExercises.length}</span>
                </div>
            </div>
        `;
    },

    renderProgressPage() {
        return `
            <div class="container mt-6">
                <h1 class="text-2xl font-bold mb-6">学习进度</h1>
                
                <div class="grid grid-cols-4 gap-4 mb-6">
                    <div class="stats-card">
                        <div class="stats-value">${this.learnedWords.length}</div>
                        <div class="stats-label">已学单词</div>
                    </div>
                    <div class="stats-card">
                        <div class="stats-value">${this.completedLessons.length}</div>
                        <div class="stats-label">已完成课程</div>
                    </div>
                    <div class="stats-card">
                        <div class="stats-value">7</div>
                        <div class="stats-label">连续学习天数</div>
                    </div>
                    <div class="stats-card">
                        <div class="stats-value">1560</div>
                        <div class="stats-label">学习积分</div>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-6">
                    <div>
                        <h2 class="text-lg font-bold mb-4">学习统计</h2>
                        <div class="card">
                            <div class="flex justify-between mb-2">
                                <span>今日学习</span>
                                <span>45分钟</span>
                            </div>
                            <div class="flex justify-between mb-2">
                                <span>本周学习</span>
                                <span>5小时20分钟</span>
                            </div>
                            <div class="flex justify-between mb-2">
                                <span>本月学习</span>
                                <span>23小时</span>
                            </div>
                            <div class="flex justify-between">
                                <span>累计学习</span>
                                <span>156小时</span>
                            </div>
                        </div>
                        
                        <h2 class="text-lg font-bold mt-6 mb-4">各语言进度</h2>
                        <div class="card">
                            ${this.languages.map(lang => {
                                const progress = lang.id === 'en' ? 60 : lang.id === 'ja' ? 40 : 20;
                                return `
                                    <div class="flex justify-between items-center mb-3">
                                        <span>${lang.flag} ${lang.name}</span>
                                        <span>${progress}%</span>
                                    </div>
                                    <div class="progress-bar mb-4">
                                        <div class="progress-fill" style="width: ${progress}%"></div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                    
                    <div>
                        <h2 class="text-lg font-bold mb-4">成就徽章</h2>
                        <div class="achievements-grid">
                            ${this.achievements.map(achievement => `
                                <div class="achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}">
                                    <div class="achievement-icon">${achievement.icon}</div>
                                    <div class="font-medium text-sm">${achievement.name}</div>
                                    <div class="text-xs text-gray">${achievement.description}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderCommunityPage() {
        return `
            <div class="container mt-6">
                <div class="tab-navigation">
                    <button class="tab-item active" data-tab="posts">社区动态</button>
                    <button class="tab-item" data-tab="leaderboard">排行榜</button>
                    <button class="tab-item" data-tab="achievements">成就展示</button>
                </div>
                
                <div id="posts-content" class="tab-content">
                    ${this.communityPosts.map(post => `
                        <div class="community-post">
                            <div class="post-header">
                                <div class="post-avatar">${post.avatar}</div>
                                <div>
                                    <div class="post-author">${post.author}</div>
                                    <div class="post-time">${post.time}</div>
                                </div>
                            </div>
                            <div class="post-content">${post.content}</div>
                            <div class="post-actions">
                                <div class="post-action">
                                    <span>👍</span>
                                    <span>${post.likes}</span>
                                </div>
                                <div class="post-action">
                                    <span>💬</span>
                                    <span>${post.comments}</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div id="leaderboard-content" class="tab-content" style="display: none;">
                    <h2 class="text-lg font-bold mb-4">学习排行榜</h2>
                    ${this.leaderboard.map(entry => `
                        <div class="leaderboard-item">
                            <div class="leaderboard-rank ${this.getRankClass(entry.rank)}">${entry.rank}</div>
                            <div class="leaderboard-info">
                                <div class="leaderboard-name">${entry.name}</div>
                                <div class="leaderboard-points">${entry.points} 积分</div>
                            </div>
                            <div class="text-primary font-bold">${entry.points}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div id="achievements-content" class="tab-content" style="display: none;">
                    <h2 class="text-lg font-bold mb-4">成就展示墙</h2>
                    <div class="achievements-grid">
                        ${this.achievements.map(achievement => `
                            <div class="achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}">
                                <div class="achievement-icon">${achievement.icon}</div>
                                <div class="font-medium text-sm">${achievement.name}</div>
                                <div class="text-xs text-gray">${achievement.description}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    },

    getRankClass(rank) {
        if (rank === 1) return 'gold';
        if (rank === 2) return 'silver';
        if (rank === 3) return 'bronze';
        return 'other';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
