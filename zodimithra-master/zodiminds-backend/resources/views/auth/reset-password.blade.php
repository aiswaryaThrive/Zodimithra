<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Password - Astrology Platform</title>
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
            --success: #10b981;
        }
        
        body {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .reset-container {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            width: 100%;
            max-width: 460px;
        }
        
        .reset-header {
            background: linear-gradient(135deg, var(--success), #059669);
            color: white;
            padding: 2.5rem 2rem;
            text-align: center;
            position: relative;
        }
        
        .reset-header h2 {
            margin: 0;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .reset-header p {
            opacity: 0.9;
            margin: 0.5rem 0 0 0;
            font-size: 0.95rem;
        }
        
        .reset-icon {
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
        
        .reset-body {
            padding: 2.5rem 2rem;
        }
        
        .info-text {
            text-align: center;
            color: var(--gray);
            margin-bottom: 2rem;
            line-height: 1.6;
            font-size: 0.95rem;
            background: #ecfdf5;
            border-left: 4px solid var(--success);
            padding: 1rem;
            border-radius: 8px;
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
            border-color: var(--success);
            box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
        }
        
        .input-icon {
            position: absolute;
            right: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: var(--gray);
        }
        
        .btn-reset {
            background: linear-gradient(135deg, var(--success), #059669);
            color: white;
            border: none;
            border-radius: 12px;
            padding: 0.75rem 1.5rem;
            font-weight: 600;
            font-size: 1rem;
            width: 100%;
            transition: all 0.3s;
            margin-top: 1rem;
        }
        
        .btn-reset:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
        }
        
        .btn-reset:disabled {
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
        
        .password-strength {
            margin-top: 0.5rem;
        }
        
        .strength-meter {
            height: 5px;
            background: #e2e8f0;
            border-radius: 5px;
            overflow: hidden;
            margin-bottom: 0.5rem;
        }
        
        .strength-fill {
            height: 100%;
            width: 0%;
            border-radius: 5px;
            transition: all 0.3s;
        }
        
        .strength-text {
            font-size: 0.8rem;
            color: var(--gray);
        }
        
        .password-match {
            font-size: 0.8rem;
            margin-top: 0.25rem;
            display: flex;
            align-items: center;
            display: none;
        }
        
        .match-icon {
            margin-right: 0.25rem;
        }
        
        .password-requirements {
            background: #f8fafc;
            border-radius: 8px;
            padding: 1rem;
            margin: 1rem 0;
            font-size: 0.85rem;
        }
        
        .requirement {
            display: flex;
            align-items: center;
            margin-bottom: 0.5rem;
            color: var(--gray);
        }
        
        .requirement i {
            margin-right: 0.5rem;
            width: 16px;
            text-align: center;
        }
        
        .requirement.met {
            color: var(--success);
        }
        
        .password-toggle {
            cursor: pointer;
            transition: color 0.3s;
        }
        
        .password-toggle:hover {
            color: var(--success);
        }
        
        @media (max-width: 480px) {
            .reset-container {
                margin: 1rem;
            }
            
            .reset-body {
                padding: 2rem 1.5rem;
            }
            
            .reset-header {
                padding: 2rem 1.5rem;
            }
        }
    </style>
</head>
<body>
    <div class="reset-container">
        <div class="reset-header">
            <div class="reset-icon">
                <i class="fas fa-key"></i>
            </div>
            <h2><i class="fas fa-star-and-crescent me-2"></i>Zodimithra</h2>
            <p>Create New Password</p>
        </div>
        
        <div class="reset-body">
            <div class="info-text">
                <i class="fas fa-shield-check me-2"></i>
                Almost done! Create a new password for your account. Make sure it's strong and secure.
            </div>
            
            <!-- Session Status -->
            <div class="alert alert-info d-flex align-items-center d-none" id="sessionStatus">
                <i class="fas fa-info-circle me-2"></i>
                <div>Session status message would appear here</div>
            </div>
            
            <form method="POST" action="{{ route('password.store') }}" id="passwordResetForm">
                @csrf
                
                <!-- Password Reset Token -->
                <input type="hidden" name="token" value="{{ $request->route('token') }}">
                
                <!-- Email Address -->
                <div class="form-group">
                    <label for="email" class="form-label">Email Address</label>
                    <input id="email" class="form-control" type="email" name="email" value="{{ old('email', $request->email) }}" required autofocus autocomplete="username" placeholder="your@email.com" readonly>
                    <i class="fas fa-envelope input-icon"></i>
                    <!-- Error messages would appear here -->
                    <div class="text-danger mt-1 small error-message" id="email-error"></div>
                </div>
                
                <!-- Password -->
                <div class="form-group">
                    <label for="password" class="form-label">New Password</label>
                    <input id="password" class="form-control" type="password" name="password" required autocomplete="new-password" placeholder="Create a strong password">
                    <i class="fas fa-lock input-icon"></i>
                    <i class="fas fa-eye password-toggle input-icon" id="togglePassword" style="right: 2.5rem;"></i>
                    
                    <!-- Password Strength Meter -->
                    <div class="password-strength">
                        <div class="strength-meter">
                            <div class="strength-fill" id="passwordStrength"></div>
                        </div>
                        <div class="strength-text" id="passwordText">Password strength</div>
                    </div>
                    
                    <!-- Password Requirements -->
                    <div class="password-requirements">
                        <div class="requirement" id="reqLength">
                            <i class="fas fa-circle"></i>
                            <span>At least 8 characters</span>
                        </div>
                        <div class="requirement" id="reqUppercase">
                            <i class="fas fa-circle"></i>
                            <span>One uppercase letter</span>
                        </div>
                        <div class="requirement" id="reqNumber">
                            <i class="fas fa-circle"></i>
                            <span>One number</span>
                        </div>
                        <div class="requirement" id="reqSpecial">
                            <i class="fas fa-circle"></i>
                            <span>One special character</span>
                        </div>
                    </div>
                    
                    <!-- Error messages would appear here -->
                    <div class="text-danger mt-1 small error-message" id="password-error"></div>
                </div>
                
                <!-- Confirm Password -->
                <div class="form-group">
                    <label for="password_confirmation" class="form-label">Confirm New Password</label>
                    <input id="password_confirmation" class="form-control" type="password" name="password_confirmation" required autocomplete="new-password" placeholder="Confirm your new password">
                    <i class="fas fa-lock input-icon"></i>
                    <i class="fas fa-eye password-toggle input-icon" id="toggleConfirmPassword" style="right: 2.5rem;"></i>
                    
                    <!-- Password Match Indicator -->
                    <div class="password-match" id="passwordMatch">
                        <i class="fas fa-times match-icon text-danger"></i>
                        <span class="text-danger">Passwords do not match</span>
                    </div>
                    
                    <!-- Error messages would appear here -->
                    <div class="text-danger mt-1 small error-message" id="password_confirmation-error"></div>
                </div>
                
                <button type="submit" class="btn-reset" id="resetButton">
                    <i class="fas fa-redo me-2"></i> Reset Password
                </button>
            </form>
            
            <div class="login-link">
                Remember your password? <a href="{{ route('login') }}">Sign in here</a>
            </div>
        </div>
    </div>

    <script>
        // Toggle password visibility
        document.getElementById('togglePassword').addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle eye icon
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
        
        document.getElementById('toggleConfirmPassword').addEventListener('click', function() {
            const confirmInput = document.getElementById('password_confirmation');
            const type = confirmInput.getAttribute('type') === 'password' ? 'text' : 'password';
            confirmInput.setAttribute('type', type);
            
            // Toggle eye icon
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
        
        // Password strength meter and requirements
        document.getElementById('password').addEventListener('input', function() {
            const password = this.value;
            const strengthMeter = document.getElementById('passwordStrength');
            const strengthText = document.getElementById('passwordText');
            
            // Check requirements
            const hasLength = password.length >= 8;
            const hasUppercase = /[A-Z]/.test(password);
            const hasNumber = /[0-9]/.test(password);
            const hasSpecial = /[^A-Za-z0-9]/.test(password);
            
            // Update requirement indicators
            updateRequirement('reqLength', hasLength);
            updateRequirement('reqUppercase', hasUppercase);
            updateRequirement('reqNumber', hasNumber);
            updateRequirement('reqSpecial', hasSpecial);
            
            // Calculate strength
            let strength = 0;
            let text = 'Very Weak';
            let color = '#ef4444';
            
            if (hasLength) strength += 25;
            if (hasUppercase) strength += 25;
            if (hasNumber) strength += 25;
            if (hasSpecial) strength += 25;
            
            // Update strength meter and text
            strengthMeter.style.width = strength + '%';
            
            if (strength >= 75) {
                text = 'Strong';
                color = '#10b981';
            } else if (strength >= 50) {
                text = 'Medium';
                color = '#f59e0b';
            } else if (strength >= 25) {
                text = 'Weak';
                color = '#f97316';
            }
            
            strengthMeter.style.background = color;
            strengthText.textContent = text;
            strengthText.style.color = color;
            
            // Check password match
            checkPasswordMatch();
        });
        
        // Update requirement indicator
        function updateRequirement(elementId, met) {
            const element = document.getElementById(elementId);
            const icon = element.querySelector('i');
            
            if (met) {
                element.classList.add('met');
                icon.className = 'fas fa-check-circle text-success';
            } else {
                element.classList.remove('met');
                icon.className = 'fas fa-circle';
            }
        }
        
        // Password match indicator
        function checkPasswordMatch() {
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('password_confirmation').value;
            const matchIndicator = document.getElementById('passwordMatch');
            
            if (confirmPassword === '') {
                matchIndicator.style.display = 'none';
                return;
            }
            
            if (password === confirmPassword) {
                matchIndicator.innerHTML = '<i class="fas fa-check match-icon text-success"></i><span class="text-success">Passwords match</span>';
                matchIndicator.style.display = 'flex';
            } else {
                matchIndicator.innerHTML = '<i class="fas fa-times match-icon text-danger"></i><span class="text-danger">Passwords do not match</span>';
                matchIndicator.style.display = 'flex';
            }
        }
        
        document.getElementById('password_confirmation').addEventListener('input', checkPasswordMatch);
        
        // Form validation
        document.getElementById('passwordResetForm').addEventListener('submit', function(e) {
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('password_confirmation').value;
            const resetButton = document.getElementById('resetButton');
            
            // Check if passwords match
            if (password !== confirmPassword) {
                e.preventDefault();
                showError('Passwords do not match. Please check and try again.');
                return;
            }
            
            // Check password strength
            if (password.length < 8) {
                e.preventDefault();
                showError('Password must be at least 8 characters long.');
                return;
            }
            
            // Show loading state
            resetButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Resetting...';
            resetButton.disabled = true;
            
            // In real application, the form would submit normally
            // This is just for demo purposes
            setTimeout(() => {
                // Simulate successful reset
                showSuccess('Password reset successfully! Redirecting to login...');
                
                // Redirect to login after delay
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            }, 1500);
        });
        
        // Show error message
        function showError(message) {
            // Remove existing error alerts
            const existingAlerts = document.querySelectorAll('.alert-danger');
            existingAlerts.forEach(alert => alert.remove());
            
            // Create new error alert
            const errorDiv = document.createElement('div');
            errorDiv.className = 'alert alert-danger';
            errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle me-2"></i> ${message}`;
            
            document.getElementById('passwordResetForm').parentNode.insertBefore(errorDiv, document.getElementById('passwordResetForm'));
            
            // Remove error after 5 seconds
            setTimeout(() => {
                errorDiv.remove();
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
            
            document.getElementById('passwordResetForm').parentNode.insertBefore(successDiv, document.getElementById('passwordResetForm'));
        }
        
        // Simulate session status (for demo purposes)
        setTimeout(() => {
            const sessionStatus = document.getElementById('sessionStatus');
            if (sessionStatus && Math.random() > 0.7) {
                sessionStatus.classList.remove('d-none');
                sessionStatus.innerHTML = '<i class="fas fa-info-circle me-2"></i><div>Your password reset link is valid for 60 minutes.</div>';
                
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