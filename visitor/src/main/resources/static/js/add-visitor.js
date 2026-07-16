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

    // Default dates
    document.getElementById('visitDate').valueAsDate = new Date();
    const now = new Date();
    document.getElementById('checkInTime').value = now.toTimeString().slice(0,5);

    const form = document.getElementById('addVisitorForm');
    
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const btn = document.getElementById('submitBtn');
            const btnText = btn.querySelector('.btn-text');
            const loader = btn.querySelector('.loader');
            
            const payload = {
                visitorName: document.getElementById('visitorName').value,
                mobileNumber: document.getElementById('mobileNumber').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                purpose: document.getElementById('purpose').value,
                hostName: document.getElementById('hostName').value,
                department: document.getElementById('department').value,
                visitDate: document.getElementById('visitDate').value,
                checkInTime: document.getElementById('checkInTime').value + ':00'
            };
            
            btn.disabled = true;
            btnText.style.display = 'none';
            loader.style.display = 'inline-block';
            
            try {
                const response = await fetch(`/api/visitors/${user.id}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
                
                if (response.ok || response.status === 201) {
                    showToast('Visitor added successfully');
                    setTimeout(() => {
                        window.location.href = '/visitors';
                    }, 1500);
                } else {
                    const data = await response.json();
                    let errorText = 'Failed to add visitor: ';
                    if (data.error) {
                        errorText += data.error;
                    } else {
                        for (const key in data) {
                            errorText += `${data[key]} `;
                        }
                    }
                    showToast(errorText, 'error');
                }
            } catch (error) {
                showToast('Server error. Please try again.', 'error');
            } finally {
                btn.disabled = false;
                btnText.style.display = 'inline';
                loader.style.display = 'none';
            }
        });
    }
});
