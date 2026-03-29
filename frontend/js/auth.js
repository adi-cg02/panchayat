document.addEventListener('DOMContentLoaded', () => {
    restrictIfAuth();

    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorEl = document.getElementById('login-error');
        
        try {
            errorEl.textContent = 'Logging in...';
            const res = await api.post('/auth/login', { email, password });
            setUser(res.user);
            window.location.href = 'dashboard.html';
        } catch (err) {
            errorEl.textContent = err.message;
        }
    });

    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const role = document.getElementById('signup-admin').checked ? 'admin' : 'user';
        const errorEl = document.getElementById('signup-error');
        
        try {
            errorEl.textContent = 'Creating account...';
            const res = await api.post('/auth/signup', { name, email, password, role });
            setUser(res.user);
            window.location.href = 'dashboard.html';
        } catch (err) {
            errorEl.textContent = err.message;
        }
    });
});

function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    
    document.getElementById(`tab-${tab}`).classList.add('active');
    document.getElementById(`${tab}-form`).classList.add('active');
    
    // Clear errors
    document.getElementById('login-error').textContent = '';
    document.getElementById('signup-error').textContent = '';
}
