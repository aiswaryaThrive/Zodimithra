<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register - Astrology Platform</title>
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
        
        .register-container {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            width: 100%;
            max-width: 480px;
        }
        
        .register-header {
            background: linear-gradient(135deg, var(--primary), var(--primary-dark));
            color: white;
            padding: 2rem;
            text-align: center;
            position: relative;
        }
        
        .register-header h2 {
            margin: 0;
            font-weight: 700;
        }
        
        .register-header p {
            opacity: 0.9;
            margin: 0.5rem 0 0 0;
        }
        
        .register-progress {
            display: flex;
            justify-content: center;
            margin-top: 1.5rem;
        }
        
        .progress-step {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 10px;
            font-weight: 600;
            font-size: 0.9rem;
        }
        
        .progress-step.active {
            background: var(--secondary);
        }
        
        .progress-step.completed {
            background: var(--success);
        }
        
        .register-body {
            padding: 2rem;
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
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(109, 40, 217, 0.1);
        }
        
        .input-icon {
            position: absolute;
            right: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: var(--gray);
        }
        
        .btn-register {
            background: linear-gradient(135deg, var(--primary), var(--primary-dark));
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
        
        .btn-register:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(109, 40, 217, 0.3);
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
        
        .terms-agreement {
            display: flex;
            align-items: flex-start;
            margin: 1.5rem 0;
            padding: 1rem;
            background: #f8fafc;
            border-radius: 12px;
        }
        
        .terms-agreement input {
            margin-right: 0.75rem;
            margin-top: 0.2rem;
            accent-color: var(--primary);
        }
        
        .terms-agreement label {
            font-size: 0.9rem;
            color: var(--gray);
        }
        
        .terms-agreement a {
            color: var(--primary);
            text-decoration: none;
            font-weight: 500;
        }
        
        .terms-agreement a:hover {
            text-decoration: underline;
        }
        
        .login-link {
            text-align: center;
            margin-top: 1.5rem;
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
        }
        
        .password-toggle {
            cursor: pointer;
            transition: color 0.3s;
        }
        
        .password-toggle:hover {
            color: var(--primary);
        }
        
        .password-match {
            font-size: 0.8rem;
            margin-top: 0.25rem;
            display: flex;
            align-items: center;
        }
        
        .match-icon {
            margin-right: 0.25rem;
        }
        
        @media (max-width: 480px) {
            .register-container {
                margin: 1rem;
            }
            
            .register-body {
                padding: 1.5rem;
            }
        }
    </style>
</head>
<body>
    <div class="register-container">
        <div class="register-header">
            <h2>Zodimithra</h2>
            <p>Create your account</p>
            
            <div class="register-progress">
                <div class="progress-step completed">1</div>
                <div class="progress-step active">2</div>
                <div class="progress-step">3</div>
            </div>
        </div>
        
        <div class="register-body">
            <!-- Session Status -->
            <div class="alert alert-info d-flex align-items-center d-none">
                <i class="fas fa-info-circle me-2"></i>
                <div>Session status message would appear here</div>
            </div>
            
            <form method="POST" action="{{ route('register') }}">
                @csrf
                
                <!-- Name -->
                <div class="form-group">
                    <label for="name" class="form-label">Full Name</label>
                    <input id="name" class="form-control" type="text" name="name" value="{{ old('name') }}" required autofocus autocomplete="name" placeholder="Enter your full name">
                    <i class="fas fa-user input-icon"></i>
                    <!-- Error messages would appear here -->
                    <div class="text-danger mt-1 small error-message" id="name-error"></div>
                </div>
                
                <!-- Email Address -->
                <div class="form-group">
                    <label for="email" class="form-label">Email Address</label>
                    <input id="email" class="form-control" type="email" name="email" value="{{ old('email') }}" required autocomplete="email" placeholder="Enter your email">
                    <i class="fas fa-envelope input-icon"></i>
                    <!-- Error messages would appear here -->
                    <div class="text-danger mt-1 small error-message" id="email-error"></div>
                </div>
                
                <!-- Password -->
                <div class="form-group">
                    <label for="password" class="form-label">Password</label>
                    <input id="password" class="form-control" type="password" name="password" required autocomplete="new-password" placeholder="Create a password">
                    <i class="fas fa-lock input-icon"></i>
                    <i class="fas fa-eye password-toggle input-icon" id="togglePassword" style="right: 2.5rem;"></i>
                    
                    <!-- Password Strength Meter -->
                    <div class="password-strength">
                        <div class="strength-meter">
                            <div class="strength-fill" id="passwordStrength"></div>
                        </div>
                        <div class="strength-text" id="passwordText">Password strength</div>
                    </div>
                    
                    <!-- Error messages would appear here -->
                    <div class="text-danger mt-1 small error-message" id="password-error"></div>
                </div>
                
                <!-- Confirm Password -->
                <div class="form-group">
                    <label for="password_confirmation" class="form-label">Confirm Password</label>
                    <input id="password_confirmation" class="form-control" type="password" name="password_confirmation" required autocomplete="new-password" placeholder="Confirm your password">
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
                
                <!-- Terms Agreement -->
                <div class="terms-agreement">
                    <input type="checkbox" id="terms" name="terms" required>
                    <label for="terms">
                        I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>. 
                        I understand that I will receive account-related emails.
                    </label>
                </div>
                
                <button type="submit" class="btn-register" id="registerButton">
                    <i class="fas fa-user-plus me-2"></i> Create Account
                </button>
            </form>
            
            <div class="login-link">
                Already have an account? <a href="{{ route('login') }}">Sign in</a>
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
        
        // Password strength meter
        document.getElementById('password').addEventListener('input', function() {
            const password = this.value;
            const strengthMeter = document.getElementById('passwordStrength');
            const strengthText = document.getElementById('passwordText');
            
            // Reset strength meter
            let strength = 0;
            let text = 'Very Weak';
            let color = '#ef4444';
            
            // Check password strength
            if (password.length >= 8) strength += 25;
            if (/[A-Z]/.test(password)) strength += 25;
            if (/[0-9]/.test(password)) strength += 25;
            if (/[^A-Za-z0-9]/.test(password)) strength += 25;
            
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
        });
        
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
        
        document.getElementById('password').addEventListener('input', checkPasswordMatch);
        document.getElementById('password_confirmation').addEventListener('input', checkPasswordMatch);
        
        // Form validation
        document.querySelector('form').addEventListener('submit', function(e) {
            let valid = true;
            
            // Check if terms are agreed
            if (!document.getElementById('terms').checked) {
                valid = false;
                document.querySelector('.terms-agreement').style.border = '1px solid #ef4444';
            } else {
                document.querySelector('.terms-agreement').style.border = 'none';
            }
            
            // Check if passwords match
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('password_confirmation').value;
            
            if (password !== confirmPassword) {
                valid = false;
                document.getElementById('password_confirmation').style.borderColor = '#ef4444';
            } else {
                document.getElementById('password_confirmation').style.borderColor = '#e2e8f0';
            }
            
            if (!valid) {
                e.preventDefault();
                
                // Show error message
                const errorDiv = document.createElement('div');
                errorDiv.className = 'alert alert-danger mt-3';
                errorDiv.innerHTML = '<i class="fas fa-exclamation-triangle me-2"></i> Please fix the errors above before submitting.';
                this.appendChild(errorDiv);
                
                // Remove error message after 3 seconds
                setTimeout(() => {
                    errorDiv.remove();
                }, 3000);
            }
        });
        
        // Hide password match indicator initially
        document.getElementById('passwordMatch').style.display = 'none';
    </script>
</body>
</html>