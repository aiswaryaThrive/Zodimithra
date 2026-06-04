<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verify Email - Astrology Platform</title>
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
            --info: #3b82f6;
        }
        
        body {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .verify-container {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            width: 100%;
            max-width: 500px;
        }
        
        .verify-header {
            background: linear-gradient(135deg, var(--info), #2563eb);
            color: white;
            padding: 2.5rem 2rem;
            text-align: center;
            position: relative;
        }
        
        .verify-header h2 {
            margin: 0;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .verify-header p {
            opacity: 0.9;
            margin: 0.5rem 0 0 0;
            font-size: 0.95rem;
        }
        
        .verify-icon {
            width: 100px;
            height: 100px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.5rem;
            font-size: 2.5rem;
            animation: pulse 2s infinite;
        }
        
        .verify-body {
            padding: 2.5rem 2rem;
        }
        
        .info-text {
            text-align: center;
            color: var(--gray);
            margin-bottom: 2rem;
            line-height: 1.6;
            font-size: 1rem;
        }
        
        .alert-success {
            background: #ecfdf5;
            border: 1px solid #a7f3d0;
            border-left: 4px solid var(--success);
            color: #065f46;
            border-radius: 12px;
            padding: 1rem;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
        }
        
        .alert-success i {
            margin-right: 0.75rem;
            font-size: 1.2rem;
        }
        
        .actions-container {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            margin: 2rem 0;
        }
        
        .btn-verify {
            background: linear-gradient(135deg, var(--info), #2563eb);
            color: white;
            border: none;
            border-radius: 12px;
            padding: 0.75rem 1.5rem;
            font-weight: 600;
            font-size: 1rem;
            width: 100%;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
        }
        
        .btn-verify:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(59, 130, 246, 0.3);
        }
        
        .btn-verify:disabled {
            opacity: 0.7;
            transform: none;
            box-shadow: none;
            cursor: not-allowed;
        }
        
        .btn-logout {
            background: transparent;
            color: var(--gray);
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 0.75rem 1.5rem;
            font-weight: 500;
            font-size: 1rem;
            width: 100%;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
        }
        
        .btn-logout:hover {
            background: #f8fafc;
            border-color: var(--gray);
            transform: translateY(-1px);
        }
        
        .verification-steps {
            background: #f8fafc;
            border-radius: 12px;
            padding: 1.5rem;
            margin: 2rem 0;
        }
        
        .step {
            display: flex;
            align-items: flex-start;
            margin-bottom: 1rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid #e2e8f0;
        }
        
        .step:last-child {
            margin-bottom: 0;
            padding-bottom: 0;
            border-bottom: none;
        }
        
        .step-number {
            width: 30px;
            height: 30px;
            background: var(--info);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            margin-right: 1rem;
            flex-shrink: 0;
        }
        
        .step-content h5 {
            margin: 0 0 0.25rem 0;
            color: var(--dark);
        }
        
        .step-content p {
            margin: 0;
            color: var(--gray);
            font-size: 0.9rem;
        }
        
        .support-link {
            text-align: center;
            margin-top: 2rem;
            color: var(--gray);
            font-size: 0.9rem;
        }
        
        .support-link a {
            color: var(--info);
            text-decoration: none;
            font-weight: 500;
        }
        
        .support-link a:hover {
            text-decoration: underline;
        }
        
        .countdown {
            text-align: center;
            margin-top: 1rem;
            color: var(--gray);
            font-size: 0.9rem;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        .fa-spinner {
            animation: spin 1s linear infinite;
        }
        
        @media (max-width: 480px) {
            .verify-container {
                margin: 1rem;
            }
            
            .verify-body {
                padding: 2rem 1.5rem;
            }
            
            .verify-header {
                padding: 2rem 1.5rem;
            }
            
            .actions-container {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <div class="verify-container">
        <div class="verify-header">
            <div class="verify-icon">
                <i class="fas fa-envelope"></i>
            </div>
            <h2><i class="fas fa-star-and-crescent me-2"></i>AstroConnect</h2>
            <p>Verify Your Email Address</p>
        </div>
        
        <div class="verify-body">
            <div class="info-text">
                Thanks for signing up! Before getting started, could you verify your email address by clicking on the link we just emailed to you? If you didn't receive the email, we will gladly send you another.
            </div>
            
            <!-- Success Message -->
            <div class="alert-success d-none" id="successAlert">
                <i class="fas fa-check-circle"></i>
                <div>A new verification link has been sent to the email address you provided during registration.</div>
            </div>
            
            <!-- Verification Steps -->
            <div class="verification-steps">
                <div class="step">
                    <div class="step-number">1</div>
                    <div class="step-content">
                        <h5>Check Your Email</h5>
                        <p>Look for a message from AstroConnect with the subject "Verify Your Email Address"</p>
                    </div>
                </div>
                <div class="step">
                    <div class="step-number">2</div>
                    <div class="step-content">
                        <h5>Click the Verification Link</h5>
                        <p>Open the email and click the verification button or link in the message</p>
                    </div>
                </div>
                <div class="step">
                    <div class="step-number">3</div>
                    <div class="step-content">
                        <h5>Get Full Access</h5>
                        <p>Once verified, you'll have full access to all AstroConnect features</p>
                    </div>
                </div>
            </div>
            
            <div class="actions-container">
                <form method="POST" action="{{ route('verification.send') }}" id="verificationForm">
                    @csrf
                    <button type="submit" class="btn-verify" id="verifyButton">
                        <i class="fas fa-paper-plane me-2"></i> Resend Verification Email
                    </button>
                </form>
                
                <form method="POST" action="{{ route('logout') }}" id="logoutForm">
                    @csrf
                    <button type="submit" class="btn-logout">
                        <i class="fas fa-sign-out-alt me-2"></i> Log Out
                    </button>
                </form>
            </div>
            
            <div class="countdown" id="countdown">
                You can request a new verification link in <span id="countdownTimer">60</span> seconds
            </div>
            
            <div class="support-link">
                Didn't receive the email? Check your spam folder or <a href="#" id="contactSupport">contact support</a>.
            </div>
        </div>
    </div>

    <script>
        let canResend = true;
        let countdownTime = 60;
        
        // Form submission handler
        document.getElementById('verificationForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!canResend) {
                showMessage('Please wait before requesting another verification email.', 'warning');
                return;
            }
            
            const verifyButton = document.getElementById('verifyButton');
            
            // Show loading state
            verifyButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Sending...';
            verifyButton.disabled = true;
            
            // Simulate API call (replace with actual form submission)
            setTimeout(() => {
                // Show success message
                document.getElementById('successAlert').classList.remove('d-none');
                
                // Reset button
                verifyButton.innerHTML = '<i class="fas fa-paper-plane me-2"></i> Resend Verification Email';
                verifyButton.disabled = false;
                
                // Start countdown
                startCountdown();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    document.getElementById('successAlert').classList.add('d-none');
                }, 5000);
            }, 1500);
        });
        
        // Countdown timer
        function startCountdown() {
            canResend = false;
            countdownTime = 60;
            const countdownElement = document.getElementById('countdownTimer');
            const countdownContainer = document.getElementById('countdown');
            
            countdownContainer.classList.remove('d-none');
            
            const countdown = setInterval(() => {
                countdownTime--;
                countdownElement.textContent = countdownTime;
                
                if (countdownTime <= 0) {
                    clearInterval(countdown);
                    canResend = true;
                    countdownContainer.innerHTML = 'You can now request a new verification link.';
                    
                    setTimeout(() => {
                        countdownContainer.classList.add('d-none');
                    }, 3000);
                }
            }, 1000);
        }
        
        // Show message function
        function showMessage(message, type) {
            // Remove existing custom alerts
            const existingAlerts = document.querySelectorAll('.custom-alert');
            existingAlerts.forEach(alert => alert.remove());
            
            // Create new alert
            const alertDiv = document.createElement('div');
            alertDiv.className = `alert alert-${type} custom-alert`;
            alertDiv.innerHTML = `<i class="fas fa-${type === 'warning' ? 'exclamation-triangle' : 'info-circle'} me-2"></i> ${message}`;
            
            document.querySelector('.verify-body').insertBefore(alertDiv, document.querySelector('.verification-steps'));
            
            // Remove alert after 5 seconds
            setTimeout(() => {
                alertDiv.remove();
            }, 5000);
        }
        
        // Contact support handler
        document.getElementById('contactSupport').addEventListener('click', function(e) {
            e.preventDefault();
            showMessage('Please email support@astroconnect.com for assistance with email verification.', 'info');
        });
        
        // Logout form confirmation
        document.getElementById('logoutForm').addEventListener('submit', function(e) {
            if (!confirm('Are you sure you want to log out? You will need to verify your email when you sign back in.')) {
                e.preventDefault();
            }
        });
        
        // Start initial countdown (for demo purposes)
        setTimeout(() => {
            startCountdown();
        }, 1000);
        
        // Add some interactive effects
        document.querySelectorAll('.step').forEach((step, index) => {
            step.style.opacity = '0';
            step.style.transform = 'translateX(-20px)';
            step.style.transition = `all 0.5s ease ${index * 0.2}s`;
            
            setTimeout(() => {
                step.style.opacity = '1';
                step.style.transform = 'translateX(0)';
            }, 500 + (index * 200));
        });
    </script>
</body>
</html>