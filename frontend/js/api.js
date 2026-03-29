const API_BASE_URL = 'http://localhost:5000/api';

const MOCK_DELAY = 300; // ms

// Initialize mock DB if empty
if (!localStorage.getItem('mock_db')) {
    localStorage.setItem('mock_db', JSON.stringify({
        users: [],
        complaints: []
    }));
}

function getDB() {
    return JSON.parse(localStorage.getItem('mock_db'));
}

function saveDB(db) {
    localStorage.setItem('mock_db', JSON.stringify(db));
}

function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

const api = {
    async post(endpoint, data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const db = getDB();
                if (endpoint === '/auth/signup') {
                    if (db.users.find(u => u.email === data.email)) {
                        return reject(new Error('User already exists'));
                    }
                    const newUser = { _id: generateId(), ...data };
                    db.users.push(newUser);
                    saveDB(db);
                    resolve({ user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role } });
                } 
                else if (endpoint === '/auth/login') {
                    const user = db.users.find(u => u.email === data.email);
                    if (!user || user.password !== data.password) {
                        return reject(new Error('Invalid credentials'));
                    }
                    resolve({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
                }
                else if (endpoint === '/complaints') {
                    const newComplaint = {
                        _id: generateId(),
                        createdAt: new Date().toISOString(),
                        ...data,
                        status: 'Pending'
                    };
                    db.complaints.push(newComplaint);
                    saveDB(db);
                    resolve(newComplaint);
                }
            }, MOCK_DELAY);
        });
    },
    
    async get(endpoint) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const db = getDB();
                if (endpoint === '/complaints') {
                    // Sort descending like the real API
                    const complaints = [...db.complaints].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
                    resolve(complaints);
                }
            }, MOCK_DELAY);
        });
    },

    async put(endpoint, data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const db = getDB();
                if (endpoint.startsWith('/complaints/')) {
                    const id = endpoint.split('/')[2];
                    const idx = db.complaints.findIndex(c => c._id === id);
                    if (idx === -1) return reject(new Error('Not found'));
                    db.complaints[idx] = { ...db.complaints[idx], ...data };
                    saveDB(db);
                    resolve(db.complaints[idx]);
                }
            }, MOCK_DELAY);
        });
    },

    async delete(endpoint) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const db = getDB();
                if (endpoint.startsWith('/complaints/')) {
                    const id = endpoint.split('/')[2];
                    const idx = db.complaints.findIndex(c => c._id === id);
                    if (idx === -1) return reject(new Error('Not found'));
                    db.complaints.splice(idx, 1);
                    saveDB(db);
                    resolve({ success: true });
                }
            }, MOCK_DELAY);
        });
    }
};

// Auth utilities
function getUser() {
    const userStr = localStorage.getItem('panchayat_user');
    return userStr ? JSON.parse(userStr) : null;
}

function setUser(user) {
    localStorage.setItem('panchayat_user', JSON.stringify(user));
}

function logout() {
    localStorage.removeItem('panchayat_user');
    window.location.href = 'index.html';
}

function checkAuth(requireAdmin = false) {
    const user = getUser();
    if (!user) {
        window.location.href = 'index.html';
        return null;
    }
    if (requireAdmin && user.role !== 'admin') {
        window.location.href = 'dashboard.html';
        return null;
    }
    return user;
}

// Redirect if already logged in (for login page)
function restrictIfAuth() {
    if (getUser()) {
        window.location.href = 'dashboard.html';
    }
}
