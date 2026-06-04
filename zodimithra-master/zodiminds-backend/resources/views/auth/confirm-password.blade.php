<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirm Password - Astrology Platform</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <style>
        :root {
            --primary: #6d28d9;
            --primary-dark: #5b21b6;
            --secondary: #f59e0b;
            --light: #f8fafc;
            --dark: #1e293b;
            --gray: #64748b;
            --warning: #f59e0b;
        }
        
        body {
            background: linear-gradient(135deg, #a52727ff 0%, #a2784bff 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .confirm-container {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            width: 100%;
            max-width: 440px;
        }
        
        .confirm-header {
            background: linear-gradient(135deg, var(--warning), #eab308);
            color: white;
            padding: 2.5rem 2rem;
            text-align: center;
            position: relative;
        }
        
        .confirm-header h2 {
            margin: 0;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .confirm-header p {
            opacity: 0.9;
            margin: 0.5rem 0 0 0;
            font-size: 0.95rem;
        }
        
        .security-icon {
            width: 80px;
            height: 80px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.5rem;
            font-size: 2rem;
        }
        
        .confirm-body {
            padding: 2.5rem 2rem;
        }
        
        .security-text {
            text-align: center;
            color: var(--gray);
            margin-bottom: 2rem;
            line-height: 1.6;
            font-size: 0.95rem;
            background: #fffbeb;
            border-left: 4px solid var(--warning);
            padding: 1rem;
            border-radius: 8px;
        }
        
        .security-features {
            display: flex;
            justify-content: space-around;
            margin: 2rem 0;
            text-align: center;
        }
        
        .feature {
            flex: 1;
            padding: 0 0.5rem;
        }
        
        .feature-icon {
            width: 50px;
            height: 50px;
            background: #fef3c7;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 0.5rem;
            color: var(--warning);
            font-size: 1.2rem;
        }
        
        .feature-text {
            font-size: 0.8rem;
            color: var(--gray);
        }
        
        .form-group {
            margin-bottom: 1.5rem;
            position: relative;
        }
        
        .form-label {
            font-weight: 600;
            color: var(--dark);
            margin-bottom: 0.5rem;
            display: block;
        }
        
        .form-control {
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            padding: 0.75rem 1rem;
            font-size: 1rem;
            transition: all 0.3s;
        }
        
        .form-control:focus {
            border-color: var(--warning);
            box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1);
        }
        
        .input-icon {
            position: absolute;
            right: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: var(--gray);
        }
        
        .btn-confirm {
            background: linear-gradient(135deg, var(--warning), #eab308);
            color: white;
            border: none;
            border-radius: 12px;
            padding: 0.75rem 1.5rem;
            font-weight: 600;
            font-size: 1rem;
            width: 100%;
            transition: all 0.3s;
            margin-top: 0.5rem;
        }
        
        .btn-confirm:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(245, 158, 11, 0.3);
        }
        
        .btn-confirm:disabled {
            opacity: 0.7;
            transform: none;
            box-shadow: none;
            cursor: not-allowed;
        }
        
        .login-link {
            text-align: center;
            margin-top: 2rem;
            color: var(--gray);
        }
        
        .login-link a {
            color: var(--primary);
            text-decoration: none;
            font-weight: 600;
        }
        
        .login-link a:hover {
            text-decoration: underline;
        }
        
        .alert {
            border-radius: 12px;
            padding: 0.75rem 1rem;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
        }
        
        .attempts-warning {
            background: #fef3c7;
            border-left: 4px solid var(--warning);
            padding: 0.75rem 1rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            font-size: 0.9rem;
            color: #92400e;
        }
        
        .attempts-warning i {
            margin-right: 0.5rem;
        }
        
        .password-toggle {
            cursor: pointer;
            transition: color 0.3s;
        }
        
        .password-toggle:hover {
            color: var(--warning);
        }
        
        @media (max-width: 480px) {
            .confirm-container {
                margin: 1rem;
            }
            
            .confirm-body {
                padding: 2rem 1.5rem;
            }
            
            .confirm-header {
                padding: 2rem 1.5rem;
            }
            
            .security-features {
                flex-direction: column;
                gap: 1rem;
            }
        }
    </style>
</head>
<body>
    <div class="confirm-container">
        <div class="confirm-header">
            <div class="security-icon">
                <i class="fas fa-shield-alt"></i>
            </div>
            <h2><i class="fas fa-star-and-crescent me-2"></i>AstroConnect</h2>
            <p>Security Verification Required</p>
        </div>
        
        <div class="confirm-body">
            <div class="security-text">
                <i class="fas fa-info-circle me-2"></i>
                This is a secure area of the application. Please confirm your password before continuing.
            </div>
            
            <!-- Security Features -->
            <div class="security-features">
                <div class="feature">
                    <div class="feature-icon">
                        <i class="fas fa-lock"></i>
                    </div>
                    <div class="feature-text">Secure Access</div>
                </div>
                <div class="feature">
                    <div class="feature-icon">
                        <i class="fas fa-user-shield"></i>
                    </div>
                    <div class="feature-text">Identity Verification</div>
                </div>
                <div class="feature">
                    <div class="feature-icon">
                        <i class="fas fa-clock"></i>
                    </div>
                    <div class="feature-text">Session Protection</div>
                </div>
            </div>
            
            <!-- Attempts Warning -->
            <div class="attempts-warning d-none" id="attemptsWarning">
                <i class="fas fa-exclamation-triangle"></i>
                <span id="warningText">Multiple failed attempts may temporarily lock your account.</span>
            </div>
            
            <!-- Session Status -->
            <div class="alert alert-info d-flex align-items-center d-none" id="sessionStatus">
                <i class="fas fa-info-circle me-2"></i>
                <div>Session status message would appear here</div>
            </div>
            
            <form method="POST" action="{{ route('password.confirm') }}" id="passwordConfirmForm">
                @csrf
                
                <!-- Password -->
                <div class="form-group">
                    <label for="password" class="form-label">Enter Your Password</label>
                    <input id="password" class="form-control" type="password" name="password" required autocomplete="current-password" placeholder="Enter your current password">
                    <i class="fas fa-lock input-icon"></i>
                    <i class="fas fa-eye password-toggle input-icon" id="togglePassword" style="right: 2.5rem;"></i>
                    
                    <!-- Error messages would appear here -->
                    <div class="text-danger mt-1 small error-message" id="password-error"></div>
                </div>
                
                <button type="submit" class="btn-confirm" id="confirmButton">
                    <i class="fas fa-shield-check me-2"></i> Confirm Password
                </button>
            </form>
            
            <div class="login-link">
                Not you? <a href="{{ route('logout') }}" onclick="event.preventDefault(); document.getElementById('logout-form').submit();">Sign out</a>
                <form id="logout-form" action="{{ route('logout') }}" method="POST" class="d-none">
                    @csrf
                </form>
            </div>
            
            <!-- Additional Security Options -->
            <div class="mt-4 pt-3 border-top">
                <div class="text-center">
                    <small class="text-muted">Having trouble? <a href="{{ route('password.request') }}">Reset your password</a> or <a href="{{ route('support') }}">contact support</a>.</small>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Track failed attempts
        let failedAttempts = 0;
        const maxAttempts = 5;
        
        // Toggle password visibility
        document.getElementById('togglePassword').addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle eye icon
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
        
        // Form submission handler
        document.getElementById('passwordConfirmForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const password = document.getElementById('password').value;
            const confirmButton = document.getElementById('confirmButton');
            const attemptsWarning = document.getElementById('attemptsWarning');
            const warningText = document.getElementById('warningText');
            
            // Simple validation
            if (!password) {
                showError('Please enter your password');
                return;
            }
            
            // Show loading state
            confirmButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Verifying...';
            confirmButton.disabled = true;
            
            // Simulate password verification (replace with actual authentication)
            setTimeout(() => {
                // Simulate success (in real app, this would be server-side validation)
                const isCorrectPassword = password.length >= 8; // Simple mock validation
                
                if (isCorrectPassword) {
                    // Success - redirect or continue
                    showSuccess('Password confirmed successfully! Redirecting...');
                    
                    // Simulate redirect
                    setTimeout(() => {
                        // In real app, this would be form submission or redirect
                        window.location.href = '/dashboard';
                    }, 1000);
                    
                } else {
                    // Failed attempt
                    failedAttempts++;
                    confirmButton.innerHTML = '<i class="fas fa-shield-check me-2"></i> Confirm Password';
                    confirmButton.disabled = false;
                    
                    showError('Incorrect password. Please try again.');
                    
                    // Show attempts warning
                    if (failedAttempts >= 2) {
                        attemptsWarning.classList.remove('d-none');
                        const remainingAttempts = maxAttempts - failedAttempts;
                        
                        if (remainingAttempts > 0) {
                            warningText.textContent = `${remainingAttempts} attempt${remainingAttempts > 1 ? 's' : ''} remaining. Multiple failed attempts may temporarily lock your account.`;
                        } else {
                            warningText.textContent = 'Account temporarily locked. Please try again later or reset your password.';
                            confirmButton.disabled = true;
                        }
                    }
                }
            }, 1500);
        });
        
        // Show error message
        function showError(message) {
            // Remove existing error alerts
            const existingAlerts = document.querySelectorAll('.alert-danger');
            existingAlerts.forEach(alert => alert.remove());
            
            // Remove existing error messages
            const existingErrors = document.querySelectorAll('.error-message');
            existingErrors.forEach(error => error.textContent = '');
            
            // Create new error alert
            const errorDiv = document.createElement('div');
            errorDiv.className = 'alert alert-danger';
            errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle me-2"></i> ${message}`;
            
            document.getElementById('passwordConfirmForm').parentNode.insertBefore(errorDiv, document.getElementById('passwordConfirmForm'));
            
            // Highlight password field
            document.getElementById('password').style.borderColor = '#ef4444';
            
            // Remove error after 5 seconds
            setTimeout(() => {
                errorDiv.remove();
                document.getElementById('password').style.borderColor = '';
            }, 5000);
        }
        
        // Show success message
        function showSuccess(message) {
            // Remove existing alerts
            const existingAlerts = document.querySelectorAll('.alert');
            existingAlerts.forEach(alert => alert.remove());
            
            // Create success alert
            const successDiv = document.createElement('div');
            successDiv.className = 'alert alert-success';
            successDiv.innerHTML = `<i class="fas fa-check-circle me-2"></i> ${message}`;
            
            document.getElementById('passwordConfirmForm').parentNode.insertBefore(successDiv, document.getElementById('passwordConfirmForm'));
        }
        
        // Simulate session status (for demo purposes)
        setTimeout(() => {
            const sessionStatus = document.getElementById('sessionStatus');
            if (sessionStatus && Math.random() > 0.5) {
                sessionStatus.classList.remove('d-none');
                sessionStatus.innerHTML = '<i class="fas fa-info-circle me-2"></i><div>For your security, please confirm your password to continue.</div>';
                
                setTimeout(() => {
                    sessionStatus.classList.add('d-none');
                }, 5000);
            }
        }, 1000);
        
        // Auto-focus password field
        document.getElementById('password').focus();
    </script>
</body>
</html>