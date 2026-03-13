// Local Auth Logic - Using keys from utils.js

// Signup Logic
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const fullName = document.getElementById('fullName').value;

        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        if (users.find(u => u.email === email)) {
            showToast("User already exists!", 'error');
            return;
        }

        const newUser = {
            uid: 'user_' + Date.now(),
            fullName,
            email,
            password, // In a real app, never store passwords in plain text!
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
        
        showToast("Account created successfully!");
        setTimeout(() => window.location.href = 'dashboard.html', 1000);
    });
}

// Login Logic
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
            showToast("Login successful!");
            setTimeout(() => window.location.href = 'dashboard.html', 1000);
        } else {
            showToast("Invalid email or password", 'error');
        }
    });
}

// Google Login Mock
const googleBtn = document.getElementById('googleLogin');
if (googleBtn) {
    googleBtn.addEventListener('click', () => {
        const mockUser = {
            uid: 'google_user_123',
            fullName: 'Google User',
            email: 'google@example.com',
            createdAt: new Date().toISOString()
        };
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(mockUser));
        showToast("Signed in with Google (Mock)");
        setTimeout(() => window.location.href = 'dashboard.html', 1000);
    });
}

// Protected Route Check
const path = window.location.pathname.toLowerCase();
const user = JSON.parse(localStorage.getItem(CURRENT_USER_KEY));

const isProtected = path.includes('dashboard.html') || path.includes('booking.html');
const isAuthPage = path.includes('login.html') || path.includes('signup.html');

if (isProtected && !user) {
    window.location.href = 'login.html';
} else if (isAuthPage && user) {
    window.location.href = 'dashboard.html';
}
