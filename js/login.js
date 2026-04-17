// Vedanta - Login JavaScript

document.addEventListener('DOMContentLoaded', () => {
    
    console.log('🔐 Vedanta Login System Initialized');
    
    // Get DOM elements
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const nameInput = document.getElementById('name');
    const emailError = document.getElementById('emailError');
    const togglePasswordBtn = document.getElementById('togglePassword');
    
    // Constants
    const ALLOWED_DOMAIN = '@cemk.ac.in';
    
    // Real-time email validation
    const validateEmail = () => {
        const email = emailInput.value.trim();
        
        if (email === '') {
            emailError.textContent = '';
            emailError.style.color = '';
            return false;
        }
        
        if (!email.endsWith(ALLOWED_DOMAIN)) {
            emailError.innerHTML = `❌ Email must end with ${ALLOWED_DOMAIN}`;
            emailError.style.color = '#ef4444';
            return false;
        }
        
        // Basic email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            emailError.innerHTML = '❌ Invalid email format';
            emailError.style.color = '#ef4444';
            return false;
        }
        
        emailError.innerHTML = '✅ Valid institutional email';
        emailError.style.color = '#10b981';
        return true;
    };
    
    // Attach validation to email input
    if (emailInput) {
        emailInput.addEventListener('input', validateEmail);
        emailInput.addEventListener('blur', validateEmail);
    }
    
    // Toggle password visibility
    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = togglePasswordBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-eye');
                icon.classList.toggle('fa-eye-slash');
            }
        });
    }
    
    // Form submission handler
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            console.log('📝 Form submitted');
            
            // Validate all fields
            const isEmailValid = validateEmail();
            const name = nameInput.value.trim();
            const password = passwordInput.value;
            
            // Name validation
            if (name === '') {
                alert('Please enter your full name');
                nameInput.focus();
                return;
            }
            
            // Password validation
            if (password.length < 1) {
                alert('Please enter your password');
                passwordInput.focus();
                return;
            }
            
            // Email validation
            if (!isEmailValid) {
                alert(`Email must end with ${ALLOWED_DOMAIN}`);
                emailInput.focus();
                return;
            }
            
            console.log('✅ Validation passed');
            
            // Proceed with login
            await handleSuccessfulLogin(name);
        });
    }
    
    // login 
    const handleSuccessfulLogin = async (name) => {
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        
        // Update button state
        submitBtn.innerHTML = `
            <span style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                <i class="fas fa-spinner fa-spin"></i>
                Authenticating...
            </span>
        `;
        submitBtn.disabled = true;
        
        // Simulate authentication delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Success state
        submitBtn.innerHTML = `
            <span style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                <i class="fas fa-check-circle"></i>
                Access Granted · Welcome ${name.split(' ')[0]}
            </span>
        `;
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        // Store login info in sessionStorage 
        const userData = {
            name: name,
            email: emailInput.value,
            loginTime: new Date().toISOString(),
            rank: 'Gamma'
        };
        
        try {
            sessionStorage.setItem('vedanta_user', JSON.stringify(userData));
            console.log('💾 User data saved:', userData);
        } catch (e) {
            console.warn('⚠️ Storage not available, continuing anyway');
        }
        
        // Show success message
        setTimeout(() => {
            // Try multiple redirect methods
            console.log('🔄 Redirecting to dashboard...');
            
            // Create a visible link as fallback
            const redirectContainer = document.createElement('div');
            redirectContainer.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(20, 20, 35, 0.95);
                backdrop-filter: blur(20px);
                padding: 30px;
                border-radius: 20px;
                text-align: center;
                z-index: 9999;
                border: 1px solid rgba(139, 92, 246, 0.5);
                box-shadow: 0 20px 40px rgba(0,0,0,0.5);
            `;
            
            redirectContainer.innerHTML = `
                <div style="font-size: 48px; margin-bottom: 20px;">✅</div>
                <h3 style="color: white; margin-bottom: 10px; font-size: 20px;">Login Successful!</h3>
                <p style="color: #a78bfa; margin-bottom: 20px;">Welcome, ${name.split(' ')[0]}!</p>
                <button id="manualRedirectBtn" style="
                    background: linear-gradient(135deg, #8b5cf6, #ec4899);
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 50px;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: transform 0.2s;
                " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                    Enter Dashboard →
                </button>
                <p style="color: #6b7280; font-size: 12px; margin-top: 15px;">
                    Click the button above if you're not redirected automatically
                </p>
            `;
            
            document.body.appendChild(redirectContainer);
            
            // Add click handler to the button
            document.getElementById('manualRedirectBtn').addEventListener('click', () => {
                window.location.href = './dashboard.html';
            });
            
            // Try automatic redirect
            setTimeout(() => {
                window.location.href = './dashboard.html';
            }, 500);
            
            // Second attempt after 2 seconds
            setTimeout(() => {
                if (window.location.pathname.includes('login.html')) {
                    console.log('⚠️ Auto-redirect may be blocked, using replace');
                    window.location.replace('./dashboard.html');
                }
            }, 2000);
            
        }, 500);
    };
    
    // Easter egg: Double click on logo fills demo email
    const logo = document.querySelector('.fa-landmark')?.parentElement?.parentElement;
    if (logo) {
        logo.addEventListener('dblclick', () => {
            const demoEmails = [
                'student2026@cemk.ac.in',
                'aparajita.de@cemk.ac.in',
                'ignite.team@cemk.ac.in'
            ];
            const randomEmail = demoEmails[Math.floor(Math.random() * demoEmails.length)];
            emailInput.value = randomEmail;
            validateEmail();
            
            // Also fill name if empty
            if (!nameInput.value) {
                nameInput.value = 'Aparajita De';
            }
            
            // Fill password
            if (!passwordInput.value) {
                passwordInput.value = 'demo123456';
            }
            
            console.log('🎮 Demo credentials loaded');
        });
    }
    
    // Add test function to window for debugging
    window.testRedirect = () => {
        console.log('🧪 Manual redirect test');
        window.location.href = './dashboard.html';
    };
    
    console.log('✅ Login system ready');
    console.log('💡 Tip: Double-click the logo to load demo credentials');
});