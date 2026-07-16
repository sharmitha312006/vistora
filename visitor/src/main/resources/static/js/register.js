document.addEventListener('DOMContentLoaded', () => {
    // Check if already logged in
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.id) {
        window.location.href = '/dashboard';
    }

    const registerForm = document.getElementById('registerForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const btn = document.getElementById('registerBtn');
            const btnText = btn.querySelector('.btn-text');
            const loader = btn.querySelector('.loader');
            const errorMsg = document.getElementById('errorMessage');
            const successMsg = document.getElementById('successMessage');
            
            // UI State
            btn.disabled = true;
            btnText.style.display = 'none';
            loader.style.display = 'inline-block';
            errorMsg.style.display = 'none';
            successMsg.style.display = 'none';
            
            try {
                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, email, password })
                });
                
                const data = await response.json();
                
                if (response.ok || response.status === 201) {
                    successMsg.textContent = 'Registration successful! Redirecting to login...';
                    successMsg.style.display = 'block';
                    setTimeout(() => {
                        window.location.href = '/';
                    }, 2000);
                } else {
                    if (data.error) {
                        errorMsg.textContent = data.error;
                    } else {
                        // Handle validation errors format
                        let errorText = 'Registration failed: ';
                        for (const key in data) {
                            errorText += `${data[key]} `;
                        }
                        errorMsg.textContent = errorText;
                    }
                    errorMsg.style.display = 'block';
                }
            } catch (error) {
                errorMsg.textContent = 'Server error. Please try again later.';
                errorMsg.style.display = 'block';
            } finally {
                btn.disabled = false;
                btnText.style.display = 'inline';
                loader.style.display = 'none';
            }
        });
    }
});
