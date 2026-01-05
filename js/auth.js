// ===== AUTH PAGE - LOGIN/SIGNUP =====

let isLogin = true;

// Toggle between login and signup
function toggleMode() {
    isLogin = !isLogin;
    
    const title = document.getElementById('authTitle');
    const subtitle = document.getElementById('authSubtitle');
    const nameField = document.getElementById('nameField');
    const submitBtn = document.getElementById('submitBtn');
    const toggleText = document.getElementById('toggleText');
    
    if (isLogin) {
        title.textContent = 'Welcome Back!';
        subtitle.textContent = 'Login to continue shopping';
        nameField.classList.add('hidden');
        submitBtn.textContent = 'Login';
        toggleText.innerHTML = "Don't have an account? <button type='button' onclick='toggleMode()'>Sign Up</button>";
    } else {
        title.textContent = 'Create Account';
        subtitle.textContent = 'Sign up to get started';
        nameField.classList.remove('hidden');
        submitBtn.textContent = 'Sign Up';
        toggleText.innerHTML = "Already have an account? <button type='button' onclick='toggleMode()'>Login</button>";
    }
}

// Handle form submission
function handleAuth(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const name = isLogin ? email.split('@')[0] : document.getElementById('name').value;
    
    // Save user info (demo mode - no real authentication)
    const user = { name: name, email: email };
    localStorage.setItem('user', JSON.stringify(user));
    
    // Redirect to home page
    window.location.href = 'index.html';
}
