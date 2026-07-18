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

document.addEventListener('DOMContentLoaded', async () => {
    const user = checkAuth();
    if (!user) return;
    
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
        localStorage.removeItem('user');
        window.location.href = '/';
    });
    
    document.getElementById('sidebarToggle')?.addEventListener('click', () => {
        document.getElementById('sidebar')?.classList.toggle('show');
    });

    const urlParams = new URLSearchParams(window.location.search);
    const visitorId = urlParams.get('id');
    
    if (!visitorId) {
        window.location.href = '/my-visitors';
        return;
    }

    const form = document.getElementById('editVisitorForm');
    const loadingData = document.getElementById('loadingData');

    // Load visitor data
    try {
        const response = await fetch(`/api/visitors/${visitorId}`);
        if (!response.ok) throw new Error('Failed to load');
        
        const visitor = await response.json();
        
        // Populate form
        document.getElementById('visitorId').value = visitor.id;
        document.getElementById('visitorName').value = visitor.visitorName;
        document.getElementById('mobileNumber').value = visitor.mobileNumber;
        document.getElementById('email').value = visitor.email;
        document.getElementById('address').value = visitor.address;
        document.getElementById('purpose').value = visitor.purpose;
        document.getElementById('hostName').value = visitor.hostName;
        document.getElementById('department').value = visitor.department;
        document.getElementById('visitDate').value = visitor.visitDate;
        
        // Handle time format (remove seconds if present for the time input)
        let inTime = visitor.checkInTime;
        if (inTime && inTime.length > 5) inTime = inTime.substring(0, 5);
        document.getElementById('checkInTime').value = inTime;
        
        loadingData.style.display = 'none';
        form.style.display = 'block';
    } catch (error) {
        showToast('Error loading visitor data', 'error');
        setTimeout(() => window.location.href = '/my-visitors', 2000);
    }

    // Submit edit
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
            const response = await fetch(`/api/visitors/${visitorId}/user/${user.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            
            if (response.ok) {
                showToast('Visitor updated successfully');
                setTimeout(() => {
                    window.location.href = '/my-visitors';
                }, 1500);
            } else {
                const data = await response.json();
                let errorText = 'Failed to update: ';
                if (data.error) errorText += data.error;
                else {
                    for (const key in data) errorText += `${data[key]} `;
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
});
