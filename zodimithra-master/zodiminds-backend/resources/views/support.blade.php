<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Support – ZodiMinds</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #FFF5EA 0%, #F5ECE4 50%, #EDE0D4 100%);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 24px;
            color: #3C2A1E;
        }

        .card {
            background: #fff;
            border-radius: 24px;
            padding: 48px 40px;
            max-width: 480px;
            width: 100%;
            box-shadow: 0 8px 40px rgba(107, 79, 59, 0.12);
            text-align: center;
        }

        .logo {
            width: 64px;
            height: 64px;
            background: linear-gradient(135deg, #683F27, #A07C64);
            border-radius: 16px;
            margin: 0 auto 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
        }

        h1 {
            font-size: 26px;
            font-weight: 700;
            color: #2E1A0E;
            margin-bottom: 8px;
            letter-spacing: -0.3px;
        }

        .subtitle {
            font-size: 15px;
            color: #8B6F5C;
            line-height: 1.6;
            margin-bottom: 36px;
        }

        .section {
            background: #FDF8F4;
            border: 1px solid #EDE0D4;
            border-radius: 16px;
            padding: 20px 24px;
            margin-bottom: 16px;
            text-align: left;
        }

        .section-label {
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            color: #A07C64;
            margin-bottom: 6px;
        }

        .section-value {
            font-size: 15px;
            font-weight: 600;
            color: #2E1A0E;
        }

        .email-link {
            color: #683F27;
            text-decoration: none;
            font-weight: 600;
        }

        .email-link:hover {
            text-decoration: underline;
        }

        .cta {
            display: inline-block;
            margin-top: 28px;
            background: #683F27;
            color: #fff;
            font-size: 15px;
            font-weight: 600;
            padding: 14px 32px;
            border-radius: 12px;
            text-decoration: none;
            transition: background 0.2s;
            width: 100%;
        }

        .cta:hover {
            background: #4e2e1b;
        }

        .footer {
            margin-top: 32px;
            font-size: 13px;
            color: #B09080;
        }
    </style>
</head>

<body>

    <div class="card">
        <!-- <div class="logo">🔮</div> -->

        <h1>We're here to help</h1>
        <p class="subtitle">
            Have a question or need assistance? Reach out to the Zodiminds support team and we'll get back to you as
            soon as possible.
        </p>

        <div class="section">
            <div class="section-label">Email Support</div>
            <div class="section-value">
                <a href="mailto:zodimithra@gmail.com" class="email-link">zodimithra@gmail.com</a>
            </div>
        </div>

        <div class="section">
            <div class="section-label">Response Time</div>
            <div class="section-value">Within 24–48 hours</div>
        </div>

        <div class="section">
            <div class="section-label">Support Hours</div>
            <div class="section-value">Monday – Saturday, 10 AM – 6 PM IST</div>
        </div>

        <a href="mailto:zodimithra@gmail.com" class="cta">Contact Support</a>
    </div>

    <p class="footer">&copy; {{ date('Y') }} Zodiminds. All rights reserved.</p>

</body>

</html>