// ===== COMMON FUNCTIONS FOR ALL PAGES =====

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateNavbar();
});

// Update navbar to show user info or login button
function updateNavbar() {
    const user = localStorage.getItem('user');
    const authBtn = document.getElementById('authBtn');
    const userInfo = document.getElementById('userInfo');
    const userName = document.getElementById('userName');
    
    if (user && authBtn && userInfo) {
        const userData = JSON.parse(user);
        authBtn.classList.add('hidden');
        userInfo.classList.remove('hidden');
        userName.textContent = userData.name;
    }
}

// Logout function
function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}

// Toggle mobile menu
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('hidden');
}
