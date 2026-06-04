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
        
        .password-container {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            width: 100%;
            max-width: 440px;
        }
        
        .password-header {
            background: linear-gradient(135deg, var(--primary), var(--primary-dark));
            color: white;
            padding: 2.5rem 2rem;
            text-align: center;
            position: relative;
        }
        
        .password-header h2 {
            margin: 0;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .password-header p {
            opacity: 0.9;
            margin: 0.5rem 0 0 0;
            font-size: 0.95rem;
        }
        
        .password-icon {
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
        
        .password-body {
            padding: 2.5rem 2rem;
        }
        
        .info-text {
            text-align: center;
            color: var(--gray);
            margin-bottom: 2rem;
            line-height: 1.6;
            font-size: 0.95rem;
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
        
        .btn-reset {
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
        
        .btn-reset:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(109, 40, 217, 0.3);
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
        
        .success-state {
            text-align: center;
            padding: 2rem 1rem;
        }
        
        .success-icon {
            width: 80px;
            height: 80px;
            background: var(--success);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.5rem;
            color: white;
            font-size: 2rem;
        }
        
        .success-state h3 {
            color: var(--success);
            margin-bottom: 1rem;
        }
        
        .success-state p {
            color: var(--gray);
            line-height: 1.6;
            margin-bottom: 1.5rem;
        }
        
        .countdown {
            font-size: 0.9rem;
            color: var(--gray);
            margin-top: 1rem;
        }
        
        @media (max-width: 480px) {
            .password-container {
                margin: 1rem;
            }
            
            .password-body {
                padding: 2rem 1.5rem;
            }
            
            .password-header {
                padding: 2rem 1.5rem;
            }
        }
    </style>
</head>
<body>
    <div class="password-container">
        <div class="password-header">
            <div class="password-icon">
                <i class="fas fa-key"></i>
            </div>
            <h2>Zodimithra</h2>
            <p>Reset your password</p>
        </div>
        
        <div class="password-body">
            <!-- Success State (Hidden by default) -->
            <div class="success-state d-none" id="successState">
                <div class="success-icon">
                    <i class="fas fa-check"></i>
                </div>
                <h3>Check Your Email</h3>
                <p>We've sent a password reset link to your email address. Please check your inbox and follow the instructions to reset your password.</p>
                <div class="countdown" id="countdown">
                    You can request a new link in <span id="countdownTimer">60</span> seconds
                </div>
                <a href="/" class="btn btn-outline-primary rounded-pill px-4 mt-2" id="backToLogin">
                    <i class="fas fa-arrow-left me-2"></i> Back to Login
                </a>
            </div>
            
            <!-- Reset Form -->
            <div id="resetForm">
                <div class="info-text">
                    Forgot your password? No problem. Just enter your email address and we'll send you a link to reset your password.
                </div>
                
                <!-- Session Status -->
                <div class="alert alert-info d-flex align-items-center d-none" id="sessionStatus">
                    <i class="fas fa-info-circle me-2"></i>
                    <div>Session status message would appear here</div>
                </div>
                
                <form method="POST" action="{{ route('password.email') }}" id="passwordResetForm">
                    @csrf
                    
                    <!-- Email Address -->
                    <div class="form-group">
                        <label for="email" class="form-label">Email Address</label>
                        <input id="email" class="form-control" type="email" name="email" value="{{ old('email') }}" required autofocus placeholder="Enter your email address">
                        <i class="fas fa-envelope input-icon"></i>
                        <!-- Error messages would appear here -->
                        <div class="text-danger mt-1 small error-message" id="email-error"></div>
                    </div>
                    
                    <button type="submit" class="btn-reset" id="resetButton">
                        <i class="fas fa-paper-plane me-2"></i> Send Reset Link
                    </button>
                </form>
                
                <div class="login-link">
                    Remember your password? <a href="{{ route('login') }}">Sign in here</a>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Form submission handler
        document.getElementById('passwordResetForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const resetButton = document.getElementById('resetButton');
            
            // Simple email validation
            if (!validateEmail(email)) {
                showError('Please enter a valid email address');
                return;
            }
            
            // Show loading state
            resetButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Sending...';
            resetButton.disabled = true;
            
            // Simulate API call (replace with actual form submission)
            setTimeout(() => {
                // Show success state
                document.getElementById('resetForm').classList.add('d-none');
                document.getElementById('successState').classList.remove('d-none');
                
                // Start countdown timer
                startCountdown();
            }, 1500);
        });
        
        // Email validation function
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
        
        // Show error message
        function showError(message) {
            // Remove existing error alerts
            const existingAlerts = document.querySelectorAll('.alert-danger');
            existingAlerts.forEach(alert => alert.remove());
            
            // Create new error alert
            const errorDiv = document.createElement('div');
            errorDiv.className = 'alert alert-danger';
            errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle me-2"></i> ${message}`;
            
            document.getElementById('resetForm').insertBefore(errorDiv, document.getElementById('passwordResetForm'));
            
            // Remove error after 5 seconds
            setTimeout(() => {
                errorDiv.remove();
            }, 5000);
        }
        
        // Countdown timer
        function startCountdown() {
            let timeLeft = 60;
            const countdownElement = document.getElementById('countdownTimer');
            
            const countdown = setInterval(() => {
                timeLeft--;
                countdownElement.textContent = timeLeft;
                
                if (timeLeft <= 0) {
                    clearInterval(countdown);
                    document.getElementById('countdown').innerHTML = '<a href="#" id="requestNewLink">Request a new link</a>';
                    
                    document.getElementById('requestNewLink').addEventListener('click', function(e) {
                        e.preventDefault();
                        document.getElementById('successState').classList.add('d-none');
                        document.getElementById('resetForm').classList.remove('d-none');
                        document.getElementById('resetButton').innerHTML = '<i class="fas fa-paper-plane me-2"></i> Send Reset Link';
                        document.getElementById('resetButton').disabled = false;
                    });
                }
            }, 1000);
        }
        
        // Back to login button
        document.getElementById('backToLogin').addEventListener('click', function() {
            // In a real app, this would redirect to login page
            window.location.href = 'login.html';
        });
        
        // Simulate session status (for demo purposes)
        setTimeout(() => {
            const sessionStatus = document.getElementById('sessionStatus');
            if (sessionStatus && Math.random() > 0.7) {
                sessionStatus.classList.remove('d-none');
                sessionStatus.innerHTML = '<i class="fas fa-info-circle me-2"></i><div>Password reset link has been sent to your email.</div>';
                
                setTimeout(() => {
                    sessionStatus.classList.add('d-none');
                }, 5000);
            }
        }, 1000);
    </script>
</body>
</html>