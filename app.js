document.addEventListener('DOMContentLoaded', function() {
    // App State
    let userData = JSON.parse(localStorage.getItem('studyPlanUserData')) || null;
    let completedTopics = JSON.parse(localStorage.getItem('completedTopics')) || {};
    let currentFilter = 'all';

    // DOM Elements
    const views = {
        onboarding: document.getElementById('view-onboarding'),
        plan: document.getElementById('view-plan'),
        complete: document.getElementById('view-complete')
    };

    const onboardingForm = document.getElementById('onboarding-form');
    const cardsList = document.getElementById('cards-list');
    const progressBar = document.getElementById('progress-bar');
    const statDone = document.getElementById('stat-done');
    const statRemaining = document.getElementById('stat-remaining');
    const statStreak = document.getElementById('stat-streak');
    const tabs = document.querySelectorAll('.tab');

    // Initialize
    function init() {
        if (userData) {
            showView('plan');
            renderPlan();
        } else {
            document.getElementById('start-date').valueAsDate = new Date();
            showView('onboarding');
        }
    }

    function showView(viewId) {
        Object.values(views).forEach(v => v.classList.remove('active'));
        views[viewId].classList.add('active');
        
        const totalCompletedDays = calculateCompletedDaysCount();
        if (viewId === 'plan' && totalCompletedDays === 50) {
            showView('complete');
            renderComplete();
        }
    }

    // Onboarding Submission
    onboardingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const startDate = document.getElementById('start-date').value;
        
        userData = { name, startDate };
        localStorage.setItem('studyPlanUserData', JSON.stringify(userData));
        
        showView('plan');
        renderPlan();
    });

    // Helpers
    function getDateForDay(dayNumber) {
        const start = new Date(userData.startDate);
        start.setDate(start.getDate() + (dayNumber - 1));
        return start;
    }

    function formatDate(date) {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    function isToday(date) {
        const today = new Date();
        return date.getDate() === today.getDate() &&
               date.getMonth() === today.getMonth() &&
               date.getFullYear() === today.getFullYear();
    }

    function isFuture(date) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date > today;
    }

    function isTopicCompleted(day, topicIndex) {
        return !!completedTopics[`day${day}_topic${topicIndex}`];
    }

    function isDayComplete(dayData) {
        return dayData.topics.every((_, idx) => isTopicCompleted(dayData.day, idx));
    }

    function isDayPartial(dayData) {
        const completedCount = dayData.topics.filter((_, idx) => isTopicCompleted(dayData.day, idx)).length;
        return completedCount > 0 && completedCount < dayData.topics.length;
    }

    function calculateCompletedDaysCount() {
        if (typeof topics === 'undefined') return 0;
        return topics.filter(dayData => isDayComplete(dayData)).length;
    }

    // New: Targeted update for stats
    function updateStats() {
        const totalDays = 50;
        const done = calculateCompletedDaysCount();
        const remaining = totalDays - done;
        
        progressBar.style.width = `${(done / totalDays) * 100}%`;
        statDone.textContent = `${done} done`;
        statRemaining.textContent = `${remaining} remaining`;
        statStreak.textContent = `${calculateStreak()} day streak`;

        if (done === totalDays && totalDays > 0) {
            showView('complete');
            renderComplete();
        }
    }

    // Rendering Logic
    function renderPlan() {
        if (!userData) return;

        document.getElementById('greeting').textContent = `Hello, ${userData.name}`;
        
        const examDate = getDateForDay(50);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const diffTime = examDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        document.getElementById('exam-countdown').textContent = diffDays >= 0 
            ? `Exam in ${diffDays} days` 
            : `Exam was ${Math.abs(diffDays)} days ago`;

        updateStats();

        cardsList.innerHTML = '';
        
        if (typeof topics === 'undefined' || topics.length === 0) {
            cardsList.innerHTML = '<p style="text-align:center; color:#888; margin-top:2rem;">Waiting for topics data...</p>';
            return;
        }

        topics.forEach((dayData, index) => {
            const date = getDateForDay(dayData.day);
            const dayIsToday = isToday(date);
            const dayDone = isDayComplete(dayData);
            const dayPartial = isDayPartial(dayData);
            
            if (currentFilter === 'today' && !dayIsToday) return;
            if (currentFilter === 'upcoming' && (dayDone || !isFuture(date) || dayIsToday)) return;
            if (currentFilter === 'completed' && !dayDone) return;

            const card = document.createElement('div');
            card.id = `day-card-${dayData.day}`;
            card.className = `day-card ${dayIsToday ? 'today' : ''} ${dayDone ? 'completed' : ''} ${dayPartial ? 'partial' : ''}`;
            card.style.animationDelay = `${index * 0.05}s`;
            
            card.innerHTML = `
                <div class="card-header">
                    <div class="card-meta">
                        <span class="day-num">Day ${dayData.day}</span>
                        <span class="day-date">${formatDate(date)}</span>
                    </div>
                    <div class="day-status-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="20" height="20">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <polyline points="22 4 12 14.01 9 11.01" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                </div>
                <div class="topic-rows">
                    ${dayData.topics.map((topic, tIdx) => {
                        const isDone = isTopicCompleted(dayData.day, tIdx);
                        const subject = dayData.subjects[tIdx] || dayData.subjects[0];
                        return `
                            <div class="topic-row ${isDone ? 'checked' : ''}" data-day="${dayData.day}" data-topic="${tIdx}">
                                <div class="topic-checkbox">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </div>
                                <span class="pill pill--${subject.toLowerCase()}">${subject}</span>
                                <span class="topic-text">${topic.replace(subject, '').replace(/^[\s:]+/, '')}</span>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;

            card.querySelectorAll('.topic-row').forEach(row => {
                row.addEventListener('click', (e) => {
                    const d = parseInt(row.dataset.day);
                    const t = parseInt(row.dataset.topic);
                    toggleTopic(d, t, row, card, dayData);
                });
            });

            cardsList.appendChild(card);
        });
    }

    function toggleTopic(day, topicIndex, rowElement, cardElement, dayData) {
        const key = `day${day}_topic${topicIndex}`;
        if (completedTopics[key]) {
            delete completedTopics[key];
            rowElement.classList.remove('checked');
        } else {
            completedTopics[key] = true;
            rowElement.classList.add('checked');
        }
        
        localStorage.setItem('completedTopics', JSON.stringify(completedTopics));
        
        // Update Card State
        const isDone = isDayComplete(dayData);
        const isPartial = isDayPartial(dayData);
        
        cardElement.classList.toggle('completed', isDone);
        cardElement.classList.toggle('partial', isPartial);
        
        // Targeted update for stats without re-rendering everything
        updateStats();
    }

    function calculateStreak() {
        if (typeof topics === 'undefined') return 0;
        
        let streak = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const start = new Date(userData.startDate);
        const diffTime = today - start;
        const currentDayNum = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
        
        for (let i = currentDayNum; i >= 1; i--) {
            const dData = topics.find(d => d.day === i);
            if (dData && isDayComplete(dData)) {
                streak++;
            } else {
                if (i > currentDayNum) continue; 
                break;
            }
        }
        return streak;
    }

    function renderComplete() {
        document.getElementById('complete-greeting').textContent = `Congratulations, ${userData.name}!`;
        const examDate = formatDate(getDateForDay(50));
        document.getElementById('complete-exam-info').textContent = `Exam Date: ${examDate}`;
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            renderPlan();
        });
    });

    init();
});
