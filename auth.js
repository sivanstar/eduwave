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
        // Theme will use default light mode
    }
}

// Form Toggle Functions
function showSignup() {
    const formsWrapper = document.getElementById('forms-wrapper');
    formsWrapper.classList.add('signup-active');
    
    // Reset forms
    document.getElementById('login-form').reset();
    hideMessage('login-message');
}

function showLogin() {
    const formsWrapper = document.getElementById('forms-wrapper');
    formsWrapper.classList.remove('signup-active');
    
    // Reset forms
    document.getElementById('signup-form').reset();
    hideMessage('signup-message');
    hidePasswordStrength();
}

// Message Functions
function showMessage(messageId, text, type = 'success') {
    const messageEl = document.getElementById(messageId);
    messageEl.textContent = text;
    messageEl.className = `message ${type} show`;
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        hideMessage(messageId);
    }, 5000);
}

function hideMessage(messageId) {
    const messageEl = document.getElementById(messageId);
    messageEl.classList.remove('show');
}

// Password Strength Checker
function checkPasswordStrength(password) {
    const strengthEl = document.getElementById('password-strength');
    const strengthBar = strengthEl.querySelector('.strength-fill');
    const strengthText = strengthEl.querySelector('.strength-text');
    
    if (password.length === 0) {
        strengthEl.style.display = 'none';
        return;
    }
    
    strengthEl.style.display = 'block';
    
    let score = 0;
    let feedback = '';
    
    // Length check
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    
    // Character variety checks
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    
    // Reset classes
    strengthEl.className = 'password-strength';
    
    if (score < 3) {
        strengthEl.classList.add('strength-weak');
        feedback = 'Weak password';
    } else if (score < 5) {
        strengthEl.classList.add('strength-medium');
        feedback = 'Medium strength';
    } else {
        strengthEl.classList.add('strength-strong');
        feedback = 'Strong password';
    }
    
    strengthText.textContent = feedback;
}

function hidePasswordStrength() {
    const strengthEl = document.getElementById('password-strength');
    strengthEl.style.display = 'none';
}

// Form Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateForm(formType) {
    if (formType === 'login') {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        if (!email || !password) {
            showMessage('login-message', 'Please fill in all fields', 'error');
            return false;
        }
        
        if (!validateEmail(email)) {
            showMessage('login-message', 'Please enter a valid email address', 'error');
            return false;
        }
    } else {
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        if (!name || !email || !password || !confirmPassword) {
            showMessage('signup-message', 'Please fill in all fields', 'error');
            return false;
        }
        
        if (!validateEmail(email)) {
            showMessage('signup-message', 'Please enter a valid email address', 'error');
            return false;
        }
        
        if (password.length < 6) {
            showMessage('signup-message', 'Password must be at least 6 characters long', 'error');
            return false;
        }
        
        if (password !== confirmPassword) {
            showMessage('signup-message', 'Passwords do not match', 'error');
            return false;
        }
    }
    
    return true;
}

// Authentication Functions
function handleLogin(e) {
    e.preventDefault();
    
    if (!validateForm('login')) return;
    
    const loginBtn = document.getElementById('login-btn');
    const loginText = document.getElementById('login-text');
    const loginLoading = document.getElementById('login-loading');
    
    // Show loading state
    loginBtn.disabled = true;
    loginText.style.display = 'none';
    loginLoading.style.display = 'inline-block';
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simulate API call
    setTimeout(() => {
        // Create user session
        const userData = {
            name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
            email: email,
            joinDate: new Date().toLocaleDateString(),
            points: Math.floor(Math.random() * 1000) + 100,
            loginTime: new Date().toISOString()
        };
        
        // Store user data
        try {
            localStorage.setItem('eduplatform_user', JSON.stringify(userData));
        } catch (e) {
            // Use in-memory storage fallback
            window.currentUser = userData;
        }
        
        showMessage('login-message', 'Login successful! Redirecting...', 'success');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
        
    }, 2000);
}

function handleSignup(e) {
    e.preventDefault();
    
    if (!validateForm('signup')) return;
    
    const signupBtn = document.getElementById('signup-btn');
    const signupText = document.getElementById('signup-text');
    const signupLoading = document.getElementById('signup-loading');
    
    // Show loading state
    signupBtn.disabled = true;
    signupText.style.display = 'none';
    signupLoading.style.display = 'inline-block';
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    
    // Simulate API call
    setTimeout(() => {
        // Create user session
        const userData = {
            name: name,
            email: email,
            joinDate: new Date().toLocaleDateString(),
            points: 0,
            isNewUser: true,
            loginTime: new Date().toISOString()
        };
        
        // Store user data
        try {
            localStorage.setItem('eduplatform_user', JSON.stringify(userData));
        } catch (e) {
            // Use in-memory storage fallback
            window.currentUser = userData;
        }
        
        showMessage('signup-message', 'Account created successfully! Redirecting...', 'success');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
        
    }, 2000);
}

// Social Login
function socialLogin(provider) {
    showMessage('login-message', `${provider} login will be available soon!`, 'error');
}

// Input Animations
function setupInputAnimations() {
    const inputs = document.querySelectorAll('input');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentNode.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentNode.classList.remove('focused');
            }
        });
        
        // Check if input has value on page load
        if (input.value) {
            input.parentNode.classList.add('focused');
        }
    });
}

// Form Submission Prevention During Loading
function resetFormButtons() {
    // Reset login button
    const loginBtn = document.getElementById('login-btn');
    const loginText = document.getElementById('login-text');
    const loginLoading = document.getElementById('login-loading');
    
    loginBtn.disabled = false;
    loginText.style.display = 'inline';
    loginLoading.style.display = 'none';
    
    // Reset signup button
    const signupBtn = document.getElementById('signup-btn');
    const signupText = document.getElementById('signup-text');
    const signupLoading = document.getElementById('signup-loading');
    
    signupBtn.disabled = false;
    signupText.style.display = 'inline';
    signupLoading.style.display = 'none';
}

// Auto-redirect if already logged in
function checkExistingSession() {
    try {
        const userData = localStorage.getItem('eduplatform_user');
        if (userData) {
            const user = JSON.parse(userData);
            // Check if login is recent (within 1 hour for better security)
            const loginTime = new Date(user.loginTime);
            const now = new Date();
            const timeDiff = now - loginTime;
            const hoursDiff = timeDiff / (1000 * 60 * 60);
            
            // Only auto-redirect if login was very recent (within 1 hour)
            if (hoursDiff < 1) {
                showMessage('login-message', 'Session restored! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
                return true;
            } else {
                // Clear old session
                localStorage.removeItem('eduplatform_user');
            }
        }
    } catch (e) {
        // Check in-memory storage
        if (window.currentUser) {
            const loginTime = new Date(window.currentUser.loginTime);
            const now = new Date();
            const timeDiff = now - loginTime;
            const hoursDiff = timeDiff / (1000 * 60 * 60);
            
            if (hoursDiff < 1) {
                showMessage('login-message', 'Session restored! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
                return true;
            } else {
                window.currentUser = null;
            }
        }
    }
    return false;
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', function() {
    // Load theme
    loadTheme();
    
    // Check existing session
    if (checkExistingSession()) return;
    
    // Setup input animations
    setupInputAnimations();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Event Listeners
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('show-signup').addEventListener('click', (e) => {
        e.preventDefault();
        showSignup();
    });
    document.getElementById('show-login').addEventListener('click', (e) => {
        e.preventDefault();
        showLogin();
    });
    
    // Form submissions
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('signup-form').addEventListener('submit', handleSignup);
    
    // Password strength checker
    document.getElementById('signup-password').addEventListener('input', (e) => {
        checkPasswordStrength(e.target.value);
    });
    
    // Real-time password confirmation
    document.getElementById('confirm-password').addEventListener('input', (e) => {
        const password = document.getElementById('signup-password').value;
        const confirmPassword = e.target.value;
        
        if (confirmPassword && password !== confirmPassword) {
            e.target.style.borderColor = 'var(--error)';
        } else {
            e.target.style.borderColor = 'var(--border-light)';
        }
    });
    
    // Add floating shapes animation delays
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        shape.style.animationDelay = `${index * 2}s`;
        shape.style.animationDuration = `${25 + index * 3}s`;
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

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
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

// Handle page visibility change to reset forms if needed
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
        resetFormButtons();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Alt + S to switch to signup
    if (e.altKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        showSignup();
    }
    // Alt + L to switch to login
    if (e.altKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        showLogin();
    }
});