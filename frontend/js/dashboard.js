let currentUser = null;
let allComplaints = [];

document.addEventListener('DOMContentLoaded', () => {
    currentUser = checkAuth();
    if (!currentUser) return;

    document.getElementById('nav-user-name').textContent = currentUser.name;
    loadComplaints();
});

async function loadComplaints() {
    const container = document.getElementById('complaints-container');
    container.innerHTML = '<div class="loading">Loading complaints...</div>';
    
    try {
        allComplaints = await api.get('/complaints');
        renderComplaints(allComplaints);
    } catch (err) {
        container.innerHTML = `<div class="error-text text-center mt-lg">Failed to load complaints. ${err.message}</div>`;
    }
}

function renderComplaints(complaints) {
    const container = document.getElementById('complaints-container');
    container.innerHTML = '';
    
    if (complaints.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="material-icons">info</span>
                <h3>No complaints found</h3>
                <p>Looks like everything is good in the neighborhood!</p>
            </div>
        `;
        return;
    }

    complaints.forEach(c => {
        const date = new Date(c.createdAt).toLocaleDateString();
        
        let statusClass = '';
        if (c.status === 'Pending') statusClass = 'status-pending';
        if (c.status === 'In Progress') statusClass = 'status-progress';
        if (c.status === 'Resolved') statusClass = 'status-resolved';

        let adminControlsHtml = '';
        if (currentUser && currentUser.role === 'admin') {
            adminControlsHtml = `
                <div class="admin-controls">
                    <span class="material-icons sm" style="color:var(--danger)">admin_panel_settings</span>
                    <select class="admin-select" onchange="updateStatus('${c._id}', this.value)">
                        <option value="Pending" ${c.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="In Progress" ${c.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                        <option value="Resolved" ${c.status === 'Resolved' ? 'selected' : ''}>Resolved</option>
                    </select>
                    <button class="btn btn-icon text-danger" onclick="deleteComplaint('${c._id}')" title="Delete">
                        <span class="material-icons sm">delete</span>
                    </button>
                </div>
            `;
        }

        let audioHtml = '';
        if (c.audioNote) {
            audioHtml = `<audio class="audio-player" src="${c.audioNote}" controls></audio>`;
        }

        const card = document.createElement('div');
        card.className = 'complaint-card';
        card.innerHTML = `
            <div class="card-header">
                <div>
                    <h3 class="card-title">${c.title}</h3>
                    <span class="card-category">
                        <span class="material-icons sm">sell</span> ${c.category}
                    </span>
                </div>
                <span class="status-badge ${statusClass}">${c.status}</span>
            </div>
            <div class="card-body">
                ${c.description ? `<p class="card-desc">${c.description}</p>` : ''}
                ${audioHtml}
            </div>
            <div class="card-footer">
                <div class="user-info">
                    <span class="material-icons sm">person</span> ${c.userName}
                </div>
                <div class="date-info">
                    <span class="material-icons sm">event</span> ${date}
                </div>
            </div>
            ${adminControlsHtml}
        `;
        container.appendChild(card);
    });
}

function applyFilters() {
    const cat = document.getElementById('filter-category').value;
    const status = document.getElementById('filter-status').value;
    
    const filtered = allComplaints.filter(c => {
        const matchCat = cat === 'All' || c.category === cat;
        const matchStatus = status === 'All' || c.status === status;
        return matchCat && matchStatus;
    });
    
    renderComplaints(filtered);
}

// Admin functions
window.updateStatus = async function(id, newStatus) {
    if(!confirm(`Change status to ${newStatus}?`)) {
        loadComplaints(); // reset select
        return;
    }
    try {
        await api.put(`/complaints/${id}`, { status: newStatus });
        loadComplaints();
    } catch(err) {
        alert('Failed to update status');
    }
}

window.deleteComplaint = async function(id) {
    if(!confirm('Are you sure you want to delete this complaint?')) return;
    try {
        await api.delete(`/complaints/${id}`);
        loadComplaints();
    } catch(err) {
        alert('Failed to delete complaint');
    }
}
