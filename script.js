// Navigation for landing page
document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.querySelector('.login-btn');
    const signupBtn = document.querySelector('.signup-btn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            if (this.tagName === 'A') return; // Let anchor href work if present
            window.location.href = 'login.html';
        });
    }
    
    if (signupBtn) {
        signupBtn.addEventListener('click', function(e) {
            if (this.tagName === 'A') return; // Let anchor href work if present
            window.location.href = 'signup.html';
        });
    }
});

// Login form handler (for login.html)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        sessionStorage.setItem('userEmail', email || 'demo@example.com');
        window.location.href = 'dashboard.html';
    });


}

// Signup form handler (for signup.html)
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        if (email && password && confirmPassword) {
            sessionStorage.setItem('userEmail', email);
            window.location.href = 'dashboard.html';
        }
    });

}

if (document.getElementById('dashboardView')) {
    // Dashboard logic
    const profileBtn = document.getElementById('profileBtn');
    const dashboardView = document.getElementById('dashboardView');
    const profileView = document.getElementById('profileView');
    const saveProfileBtn = document.getElementById('saveProfile');
    const logoutBtn = document.getElementById('logoutBtn');

    let isProfileView = false;

    function toggleProfile() {
        isProfileView = !isProfileView;
        dashboardView.classList.toggle('hidden', isProfileView);
        profileView.classList.toggle('hidden', !isProfileView);
        profileBtn.textContent = isProfileView ? '🏠' : '👤';
    }

    function loadProfile() {
        const email = sessionStorage.getItem('userEmail') || 'demo@example.com';
        document.getElementById('userEmailDisplay').textContent = email;
        document.getElementById('nickname').value = localStorage.getItem('nickname') || '';
        document.getElementById('description').value = localStorage.getItem('description') || '';
    }

    function saveProfile() {
        localStorage.setItem('nickname', document.getElementById('nickname').value);
        localStorage.setItem('description', document.getElementById('description').value);
    }

    function logout() {
        sessionStorage.clear();
        localStorage.clear();
        window.location.href = 'index.html';
    }

    profileBtn.addEventListener('click', toggleProfile);
    saveProfileBtn.addEventListener('click', saveProfile);
    logoutBtn.addEventListener('click', logout);
    loadProfile(); // Initial load
}


    

