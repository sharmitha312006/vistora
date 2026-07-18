function checkAuth() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !user.id) {
        window.location.href = '/';
        return null;
    }
    return user;
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => {
        toast.className = toast.className.replace('show', '');
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth();
    if (!user) return;
    
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
        localStorage.removeItem('user');
        window.location.href = '/';
    });
    
    document.getElementById('sidebarToggle')?.addEventListener('click', () => {
        document.getElementById('sidebar')?.classList.toggle('show');
    });

    const tbody = document.getElementById('myVisitorsTableBody');
    const tableLoader = document.getElementById('tableLoader');
    let visitorToDelete = null;
    
    async function loadMyVisitors() {
        tableLoader.style.display = 'flex';
        try {
            const response = await fetch(`/api/visitors/user/${user.id}`);
            if (!response.ok) throw new Error('Failed to fetch data');
            
            const visitors = await response.json();
            renderTable(visitors);
        } catch (error) {
            showToast('Error loading your visitors', 'error');
            console.error(error);
        } finally {
            tableLoader.style.display = 'none';
        }
    }

    function renderTable(visitors) {
        tbody.innerHTML = '';
        
        if (visitors.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;">You have not created any visitors yet.</td></tr>';
            return;
        }
        
        visitors.forEach(v => {
            const tr = document.createElement('tr');
            const statusClass = v.status === 'Checked In' ? 'status-in' : 'status-out';
            
            tr.innerHTML = `
                <td>#${v.id}</td>
                <td>
                    <strong>${v.visitorName}</strong><br>
                    <small>${v.mobileNumber}</small>
                </td>
                <td>${v.hostName}</td>
                <td>${v.department}</td>
                <td>${v.visitDate}</td>
                <td>${v.checkInTime}</td>
                <td><span class="status-badge ${statusClass}">${v.status}</span></td>
                <td>
                    <div class="action-btns">
                        <a href="/edit-visitor?id=${v.id}" class="btn-edit" title="Edit"><i class="fas fa-edit"></i></a>
                        <button class="btn-delete" title="Delete" onclick="openDeleteModal(${v.id})"><i class="fas fa-trash-alt"></i></button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    // Modal Logic
    const modal = document.getElementById('deleteModal');
    const closeBtn = modal.querySelector('.close');
    const cancelBtn = document.getElementById('cancelDelete');
    const confirmBtn = document.getElementById('confirmDelete');

    window.openDeleteModal = (id) => {
        visitorToDelete = id;
        modal.style.display = 'flex';
    };

    const closeModal = () => {
        modal.style.display = 'none';
        visitorToDelete = null;
    };

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    window.onclick = (e) => {
        if (e.target == modal) {
            closeModal();
        }
    };

    confirmBtn.addEventListener('click', async () => {
        if (!visitorToDelete) return;
        
        try {
            const response = await fetch(`/api/visitors/${visitorToDelete}/user/${user.id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                showToast('Visitor deleted successfully');
                loadMyVisitors();
            } else {
                const data = await response.json();
                showToast(data.error || 'Failed to delete', 'error');
            }
        } catch (error) {
            showToast('Server error', 'error');
        } finally {
            closeModal();
        }
    });

    // Initial load
    loadMyVisitors();
});
