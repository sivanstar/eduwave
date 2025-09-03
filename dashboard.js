// Global State
let currentUser = null;
let currentCourse = null;
let currentPage = 'dashboard';
let videoProgress = 0;
let isPlaying = false;
let videoInterval = null;

// Course data with images
const courses = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        category: "programming",
        icon: "💻",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=300&fit=crop",
        description: "Master the basics of JavaScript programming and build interactive web applications",
        lessons: 12,
        duration: "8 hours",
        difficulty: "Beginner",
        progress: 0
    },
    {
        id: 2,
        title: "UI/UX Design Principles",
        category: "design",
        icon: "🎨",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
        description: "Learn the fundamentals of user interface and user experience design",
        lessons: 8,
        duration: "6 hours",
        difficulty: "Intermediate",
        progress: 0
    },
    {
        id: 3,
        title: "Business Strategy",
        category: "business",
        icon: "📈",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop",
        description: "Develop effective business strategies and leadership skills",
        lessons: 10,
        duration: "7 hours",
        difficulty: "Intermediate",
        progress: 0
    },
    {
        id: 4,
        title: "Data Analysis with Python",
        category: "data",
        icon: "📊",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&h=300&fit=crop",
        description: "Analyze data using Python, pandas, and statistical methods",
        lessons: 15,
        duration: "12 hours",
        difficulty: "Advanced",
        progress: 0
    },
    {
        id: 5,
        title: "React Development",
        category: "programming",
        icon: "⚛️",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&h=300&fit=crop",
        description: "Build modern web applications with React and modern JavaScript",
        lessons: 20,
        duration: "16 hours",
        difficulty: "Advanced",
        progress: 0
    },
    {
        id: 6,
        title: "Digital Marketing",
        category: "business",
        icon: "📱",
        image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=500&h=300&fit=crop",
        description: "Master digital marketing strategies, SEO, and social media",
        lessons: 9,
        duration: "5 hours",
        difficulty: "Beginner",
        progress: 0
    },
    {
        id: 7,
        title: "Graphic Design Mastery",
        category: "design",
        icon: "🖌️",
        image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=500&h=300&fit=crop",
        description: "Create stunning graphics and visual designs with professional tools",
        lessons: 14,
        duration: "10 hours",
        difficulty: "Intermediate",
        progress: 0
    },
    {
        id: 8,
        title: "Machine Learning Basics",
        category: "data",
        icon: "🤖",
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500&h=300&fit=crop",
        description: "Introduction to machine learning algorithms and applications",
        lessons: 18,
        duration: "14 hours",
        difficulty: "Advanced",
        progress: 0
    }
];

// Badge definitions
const badges = [
    { id: 1, name: "First Steps", icon: "👶", description: "Complete your first lesson", earned: false },
    { id: 2, name: "Goal Setter", icon: "🎯", description: "Set your learning goals", earned: true },
    { id: 3, name: "Bookworm", icon: "📚", description: "Complete 5 courses", earned: true },
    { id: 4, name: "Quick Learner", icon: "⚡", description: "Complete a course in one day", earned: true },
    { id: 5, name: "Consistent", icon: "📅", description: "7-day learning streak", earned: false },
    { id: 6, name: "Expert", icon: "🎓", description: "Complete 10 courses", earned: false },
    { id: 7, name: "Champion", icon: "🏆", description: "Reach top 3 on leaderboard", earned: false },
    { id: 8, name: "Mentor", icon: "👨‍🏫", description: "Help other students", earned: false }
];

// Utility Functions
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    document.getElementById(pageId).classList.add('active');
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
    
    currentPage = pageId;

    if (pageId === 'courses') {
        renderCourses();
    } else if (pageId === 'leaderboard') {
        updateLeaderboard();
        renderBadges();
    } else if (pageId === 'dashboard') {
        renderRecentCourses();
    }
}

function saveUserData() {
    if (currentUser) {
        const userData = {
            ...currentUser,
            courses: courses,
            badges: badges,
            lastActivity: new Date().toISOString()
        };
        try {
            localStorage.setItem('eduplatform_user', JSON.stringify(userData));
        } catch (error) {
            window.userData = userData;
        }
    }
}

function loadUserData() {
    try {
        const userData = localStorage.getItem('eduplatform_user');
        if (userData) {
            const parsed = JSON.parse(userData);
            if (parsed.courses) {
                parsed.courses.forEach((savedCourse, index) => {
                    if (courses[index]) {
                        courses[index].progress = savedCourse.progress || 0;
                    }
                });
            }
            if (parsed.badges) {
                parsed.badges.forEach((savedBadge, index) => {
                    if (badges[index]) {
                        badges[index].earned = savedBadge.earned || false;
                    }
                });
            }
            return parsed;
        }
    } catch (error) {
        return window.userData || null;
    }
    return null;
}

function calculateTotalProgress() {
    const totalCourses = courses.length;
    const totalProgress = courses.reduce((sum, course) => sum + course.progress, 0);
    return Math.round(totalProgress / totalCourses);
}

function updateDashboardStats() {
    const enrolledCourses = courses.filter(course => course.progress > 0).length;
    const completedCourses = courses.filter(course => course.progress >= 100).length;
    const totalProgress = calculateTotalProgress();
    const certificates = completedCourses;

    document.getElementById('enrolled-count').textContent = enrolledCourses;
    document.getElementById('completed-count').textContent = completedCourses;
    document.getElementById('total-progress').textContent = totalProgress;
    document.getElementById('certificates-count').textContent = certificates;
}

// Authentication Check
function checkAuthentication() {
    const userData = loadUserData();
    if (!userData) {
        // Clear any remaining session data
        try {
            localStorage.removeItem('eduplatform_user');
        } catch (error) {
            window.userData = null;
        }
        window.location.href = 'auth.html';
        return false;
    }
    
    // Check if session is still valid (within 24 hours)
    const loginTime = new Date(userData.loginTime);
    const now = new Date();
    const timeDiff = now - loginTime;
    const hoursDiff = timeDiff / (1000 * 60 * 60);
    
    if (hoursDiff > 24) {
        // Session expired, clear data and redirect
        try {
            localStorage.removeItem('eduplatform_user');
        } catch (error) {
            window.userData = null;
        }
        window.location.href = 'auth.html';
        return false;
    }
    
    currentUser = userData;
    document.getElementById('user-name').textContent = currentUser.name;
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-joined').textContent = currentUser.joinDate;
    document.getElementById('profile-points').textContent = currentUser.points || 0;
    
    return true;
}

function logout() {
    // Clear all session data
    try {
        localStorage.removeItem('eduplatform_user');
    } catch (error) {
        window.userData = null;
    }
    
    // Clear current user
    currentUser = null;
    
    // Redirect to auth page
    window.location.href = 'auth.html';
}

// Course Management
function renderCourses(filteredCourses = courses) {
    const courseGrid = document.getElementById('course-grid');
    courseGrid.innerHTML = '';

    filteredCourses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.onclick = () => startCourse(course);

        courseCard.innerHTML = `
            <div class="course-image" style="background-image: url('${course.image}');">
                <div class="course-icon">${course.icon}</div>
                <div class="course-difficulty">${course.difficulty}</div>
            </div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <span>📚 ${course.lessons} lessons</span>
                    <span>⏱️ ${course.duration}</span>
                </div>
                <div class="course-progress">
                    <div class="progress-bar" style="width: ${course.progress}%"></div>
                </div>
                <p class="progress-text">${course.progress}% Complete</p>
            </div>
        `;

        courseGrid.appendChild(courseCard);
    });
}

function renderRecentCourses() {
    const recentCourses = courses.filter(course => course.progress > 0 && course.progress < 100).slice(0, 3);
    const recentCoursesContainer = document.getElementById('recent-courses');
    
    if (recentCourses.length === 0) {
        recentCoursesContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">📚</div>
                <h3>Start Your Learning Journey</h3>
                <p style="opacity: 0.7; margin: 1rem 0;">No courses in progress. Browse our catalog to get started!</p>
                <button class="btn" onclick="showPage('courses')">Browse Courses</button>
            </div>
        `;
        return;
    }

    recentCoursesContainer.innerHTML = '';
    recentCourses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.onclick = () => startCourse(course);

        courseCard.innerHTML = `
            <div class="course-image" style="background-image: url('${course.image}');">
                <div class="course-icon">${course.icon}</div>
                <div class="course-difficulty">${course.difficulty}</div>
            </div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <span>📚 ${course.lessons} lessons</span>
                    <span>⏱️ ${course.duration}</span>
                </div>
                <div class="course-progress">
                    <div class="progress-bar" style="width: ${course.progress}%"></div>
                </div>
                <p class="progress-text">${course.progress}% Complete</p>
            </div>
        `;

        recentCoursesContainer.appendChild(courseCard);
    });
}

function filterCourses(category) {
    const filteredCourses = category === 'all' ? courses : courses.filter(course => course.category === category);
    renderCourses(filteredCourses);

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
}

function startCourse(course) {
    currentCourse = course;
    document.getElementById('current-course-title').textContent = course.title;
    
    const currentLesson = Math.floor(course.progress / 10) + 1;
    document.getElementById('current-lesson-title').textContent = 
        `Lesson ${currentLesson}: ${getLessonTitle(currentLesson)}`;
    
    updateVideoProgress();
    showPage('video-page');
    
    videoProgress = 0;
    isPlaying = false;
    document.getElementById('play-btn').textContent = '▶️';
    updateVideoProgressBar();
}

function getLessonTitle(lessonNumber) {
    const lessonTitles = {
        1: 'Introduction & Overview',
        2: 'Getting Started',
        3: 'Core Concepts',
        4: 'Practical Examples',
        5: 'Hands-on Practice',
        6: 'Advanced Topics',
        7: 'Best Practices',
        8: 'Real-world Applications',
        9: 'Project Work',
        10: 'Final Assessment'
    };
    return lessonTitles[lessonNumber] || `Advanced Topic ${lessonNumber}`;
}

function updateVideoProgress() {
    if (!currentCourse) return;

    const progressBar = document.getElementById('current-course-progress');
    const progressText = document.getElementById('progress-text');
    
    progressBar.style.width = currentCourse.progress + '%';
    progressText.textContent = `${currentCourse.progress}% Complete`;

    const certificateBtn = document.getElementById('download-certificate');
    if (currentCourse.progress >= 100) {
        certificateBtn.classList.remove('hidden');
    } else {
        certificateBtn.classList.add('hidden');
    }
}

function completeLesson() {
    if (!currentCourse) return;

    currentCourse.progress = Math.min(currentCourse.progress + 10, 100);
    
    const courseIndex = courses.findIndex(c => c.id === currentCourse.id);
    if (courseIndex !== -1) {
        courses[courseIndex].progress = currentCourse.progress;
    }

    updateVideoProgress();
    updateDashboardStats();
    
    if (currentUser) {
        currentUser.points = (currentUser.points || 0) + 10;
        document.getElementById('profile-points').textContent = currentUser.points;
    }

    checkBadgeEarning();
    saveUserData();

    if (currentCourse.progress < 100) {
        const nextLesson = Math.floor(currentCourse.progress / 10) + 1;
        document.getElementById('current-lesson-title').textContent = 
            `Lesson ${nextLesson}: ${getLessonTitle(nextLesson)}`;
    } else {
        document.getElementById('current-lesson-title').textContent = 'Course Complete! 🎉';
        showCompletionAnimation();
        
        if (currentUser) {
            currentUser.points += 50;
            document.getElementById('profile-points').textContent = currentUser.points;
        }
    }
}

function checkBadgeEarning() {
    const completedCourses = courses.filter(course => course.progress >= 100).length;
    const coursesInProgress = courses.filter(course => course.progress > 0).length;

    if (coursesInProgress > 0 && !badges[0].earned) {
        badges[0].earned = true;
        showBadgeEarned("First Steps", "👶");
    }

    if (completedCourses >= 5 && !badges[2].earned) {
        badges[2].earned = true;
        showBadgeEarned("Bookworm", "📚");
    }

    if (completedCourses >= 10 && !badges[5].earned) {
        badges[5].earned = true;
        showBadgeEarned("Expert", "🎓");
    }
}

function showBadgeEarned(badgeName, icon) {
    const badgeNotification = document.createElement('div');
    badgeNotification.className = 'success-animation';
    badgeNotification.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 1rem;">${icon}</div>
        <h3>Badge Earned!</h3>
        <p>You've unlocked: <strong>${badgeName}</strong></p>
    `;
    
    document.body.appendChild(badgeNotification);
    
    setTimeout(() => {
        badgeNotification.remove();
    }, 3000);
}

function showCompletionAnimation() {
    const celebration = document.createElement('div');
    celebration.className = 'success-animation';
    celebration.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
        <h3>Congratulations!</h3>
        <p>You've completed <strong>${currentCourse.title}</strong></p>
        <p style="margin-top: 1rem;">+60 points earned!</p>
    `;
    
    document.body.appendChild(celebration);
    
    setTimeout(() => {
        celebration.remove();
    }, 3000);
}

// Video Player Functions
function toggleVideo() {
    isPlaying = !isPlaying;
    const playBtn = document.getElementById('play-btn');
    
    if (isPlaying) {
        playBtn.textContent = '⏸️';
        startVideoProgress();
    } else {
        playBtn.textContent = '▶️';
        stopVideoProgress();
    }
}

function startVideoProgress() {
    videoInterval = setInterval(() => {
        videoProgress += 1;
        if (videoProgress >= 300) {
            videoProgress = 300;
            stopVideoProgress();
        }
        updateVideoProgressBar();
    }, 1000);
}

function stopVideoProgress() {
    if (videoInterval) {
        clearInterval(videoInterval);
        videoInterval = null;
    }
}

function updateVideoProgressBar() {
    const progressBar = document.getElementById('video-progress-bar');
    const timeDisplay = document.getElementById('video-time');
    
    const progress = (videoProgress / 300) * 100;
    progressBar.style.width = progress + '%';
    
    const minutes = Math.floor(videoProgress / 60);
    const seconds = videoProgress % 60;
    const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    timeDisplay.textContent = `${formattedTime} / 05:00`;
}

function seekVideo(e) {
    const progressBar = document.getElementById('video-progress');
    const rect = progressBar.getBoundingClientRect();
    const clickPosition = (e.clientX - rect.left) / rect.width;
    videoProgress = Math.floor(clickPosition * 300);
    updateVideoProgressBar();
}

// Certificate Generation
function downloadCertificate() {
    if (!currentCourse || !currentUser) return;

    document.getElementById('certificate-student-name').textContent = currentUser.name;
    document.getElementById('certificate-course-name').textContent = currentCourse.title;
    document.getElementById('certificate-date').textContent = new Date().toLocaleDateString();

    const certificate = document.getElementById('certificate-template');
    certificate.classList.remove('hidden');
    
    certificate.scrollIntoView({ behavior: 'smooth' });
    
    setTimeout(() => {
        certificate.classList.add('hidden');
        
        const downloadNotification = document.createElement('div');
        downloadNotification.className = 'success-animation';
        downloadNotification.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 1rem;">📜</div>
            <h3>Certificate Downloaded!</h3>
            <p>Your certificate has been saved successfully</p>
        `;
        
        document.body.appendChild(downloadNotification);
        
        setTimeout(() => {
            downloadNotification.remove();
        }, 2000);
    }, 5000);
}

// Leaderboard
function updateLeaderboard() {
    const leaderboardData = [
        { name: 'Alice Johnson', points: 2850, courses: 12, avatar: '👩‍🎓' },
        { name: 'Edeh Juliet', points: 2640, courses: 11, avatar: '👨‍💻' },
        { name: 'Carol Davis', points: 2420, courses: 10, avatar: '👩‍🔬' },
        { name: currentUser?.name || 'You', points: currentUser?.points || 0, courses: courses.filter(c => c.progress >= 100).length, avatar: '🧑‍🎓' },
        { name: 'David Wilson', points: 1980, courses: 8, avatar: '👨‍🎨' },
        { name: 'Neye Taiwo', points: 1750, courses: 7, avatar: '👩‍💼' },
        { name: 'Frank Miller', points: 1650, courses: 6, avatar: '👨‍🔬' },
        { name: 'Grace Sandra', points: 1420, courses: 5, avatar: '👩‍🎨' }
    ];

    leaderboardData.sort((a, b) => b.points - a.points);

    const leaderboardList = document.getElementById('leaderboard-list');
    leaderboardList.innerHTML = '';

    leaderboardData.forEach((user, index) => {
        const item = document.createElement('div');
        item.className = 'leaderboard-item';
        
        if (user.name === currentUser?.name) {
            item.classList.add('current-user');
            document.getElementById('profile-rank').textContent = `#${index + 1}`;
        }

        let rankClass = '';
        if (index === 0) rankClass = 'gold';
        else if (index === 1) rankClass = 'silver';
        else if (index === 2) rankClass = 'bronze';

        item.innerHTML = `
            <div class="rank ${rankClass}">${index + 1}</div>
            <div class="user-info">
                <div class="user-name">
                    <span style="font-size: 1.5rem; margin-right: 0.5rem;">${user.avatar}</span>
                    ${user.name}
                </div>
                <div class="user-stats">
                    ${user.courses} courses completed • ${user.points} points
                </div>
            </div>
            <div class="user-points">${user.points}</div>
        `;

        leaderboardList.appendChild(item);
    });
}

function renderBadges() {
    const badgesGrid = document.getElementById('badges-grid');
    badgesGrid.innerHTML = '';

    badges.forEach(badge => {
        const badgeElement = document.createElement('div');
        badgeElement.className = `badge ${badge.earned ? 'earned' : 'locked'}`;
        badgeElement.title = badge.description;
        
        badgeElement.innerHTML = `
            <span class="badge-icon">${badge.icon}</span>
            <div class="badge-name">${badge.name}</div>
        `;

        badgesGrid.appendChild(badgeElement);
    });
}

// Theme Management
function toggleTheme() {
    document.body.classList.toggle('dark');
    const themeToggle = document.getElementById('theme-toggle');
    
    if (document.body.classList.contains('dark')) {
        themeToggle.textContent = '☀️';
        try {
            localStorage.setItem('theme', 'dark');
        } catch (e) {
            console.log('Theme saved to memory');
        }
    } else {
        themeToggle.textContent = '🌙';
        try {
            localStorage.setItem('theme', 'light');
        } catch (e) {
            console.log('Theme saved to memory');
        }
    }
}

function loadTheme() {
    try {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark');
            document.getElementById('theme-toggle').textContent = '☀️';
        }
    } catch (e) {
        // Use default light theme
    }
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    if (!checkAuthentication()) return;

    loadTheme();
    updateDashboardStats();
    renderRecentCourses();
    setupMobileMenu();

    setTimeout(() => {
        if (courses.length > 0 && (!currentUser.isNewUser)) {
            courses[0].progress = Math.floor(Math.random() * 60) + 30;
            courses[1].progress = Math.floor(Math.random() * 40) + 20;
            courses[2].progress = 100;
            courses[3].progress = Math.floor(Math.random() * 30) + 10;
            
            updateDashboardStats();
            renderRecentCourses();
            
            const totalHours = Math.floor(courses.reduce((sum, course) => sum + (course.progress * parseInt(course.duration) / 100), 0));
            document.getElementById('learning-hours').textContent = `${totalHours}h`;
            
            document.getElementById('profile-streak').textContent = Math.floor(Math.random() * 15) + 1;
            
            saveUserData();
        }
    }, 1000);

    // Event Listeners
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('logout-btn').addEventListener('click', logout);

    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            const page = e.target.getAttribute('data-page');
            showPage(page);
            
            // Close mobile menu after navigation
            const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
            const navLinks = document.getElementById('nav-links');
            if (mobileMenuToggle && navLinks) {
                mobileMenuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filterCourses(btn.dataset.category);
        });
    });

    document.getElementById('play-btn').addEventListener('click', toggleVideo);
    document.getElementById('video-progress').addEventListener('click', seekVideo);
    document.getElementById('complete-lesson').addEventListener('click', completeLesson);
    document.getElementById('download-certificate').addEventListener('click', downloadCertificate);
    
    document.getElementById('back-to-courses').addEventListener('click', () => {
        stopVideoProgress();
        showPage('courses');
    });

    if (currentUser.isNewUser) {
        setTimeout(() => {
            const welcomeMessage = document.createElement('div');
            welcomeMessage.className = 'success-animation';
            welcomeMessage.innerHTML = `
                <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
                <h3>Welcome to EduPlatform!</h3>
                <p>Start your learning journey by exploring our courses</p>
                <button class="btn" onclick="showPage('courses')" style="margin-top: 1rem;">
                    Browse Courses
                </button>
            `;
            
            document.body.appendChild(welcomeMessage);
            
            setTimeout(() => {
                welcomeMessage.remove();
            }, 5000);
            
            currentUser.isNewUser = false;
            saveUserData();
        }, 2000);
    }

    setInterval(() => {
        saveUserData();
    }, 30000);

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
            saveUserData();
        }
    });
});

// Mobile Menu Setup
function setupMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mobileMenuToggle.contains(event.target) && !navLinks.contains(event.target)) {
                mobileMenuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }
}

// Global function access
window.showPage = showPage;
window.startCourse = startCourse;
window.filterCourses = filterCourses;
window.completeLesson = completeLesson;
window.downloadCertificate = downloadCertificate;
window.toggleTheme = toggleTheme;
window.logout = logout;