// Common utility functions included here for brevity, usually in a separate file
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
    
    // Setup Sidebar/Logout
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
        localStorage.removeItem('user');
        window.location.href = '/';
    });
    
    document.getElementById('sidebarToggle')?.addEventListener('click', () => {
        document.getElementById('sidebar')?.classList.toggle('show');
    });

    const tbody = document.getElementById('visitorsTableBody');
    const tableLoader = document.getElementById('tableLoader');
    
    async function loadVisitors(url = '/api/visitors') {
        tableLoader.style.display = 'flex';
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to fetch data');
            
            const visitors = await response.json();
            renderTable(visitors);
        } catch (error) {
            showToast('Error loading visitors', 'error');
            console.error(error);
        } finally {
            tableLoader.style.display = 'none';
        }
    }

    function renderTable(visitors) {
        tbody.innerHTML = '';
        
        if (visitors.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;">No visitors found</td></tr>';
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
                        ${v.status === 'Checked In' ? 
                          `<button class="btn-checkout" title="Check Out" onclick="checkOutVisitor(${v.id})"><i class="fas fa-sign-out-alt"></i></button>` : 
                          ''}
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    // Initial load
    loadVisitors();

    // Filters and Search
    let searchTimeout;
    document.getElementById('searchInput')?.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const val = e.target.value.trim();
        searchTimeout = setTimeout(() => {
            if (val) {
                loadVisitors(`/api/visitors/search?name=${encodeURIComponent(val)}`);
            } else {
                loadVisitors();
            }
        }, 500);
    });

    document.getElementById('filterBtn')?.addEventListener('click', () => {
        const status = document.getElementById('statusFilter').value;
        const dept = document.getElementById('deptFilter').value;
        
        if (status) {
            loadVisitors(`/api/visitors/status/${encodeURIComponent(status)}`);
        } else if (dept) {
            loadVisitors(`/api/visitors/department/${encodeURIComponent(dept)}`);
        } else {
            loadVisitors();
        }
    });

    // Global Check Out Function
    window.checkOutVisitor = async (id) => {
        if (!confirm('Are you sure you want to check out this visitor?')) return;
        
        try {
            const response = await fetch(`/api/visitors/checkout/${id}`, {
                method: 'PUT'
            });
            
            if (response.ok) {
                showToast('Visitor checked out successfully');
                loadVisitors(); // reload table
            } else {
                const data = await response.json();
                showToast(data.error || 'Check out failed', 'error');
            }
        } catch (error) {
            showToast('Server error', 'error');
        }
    };
});
