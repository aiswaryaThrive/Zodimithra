<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Account Termination Policy</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="bg-gray-50 flex items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8">
    <div class="max-w-2xl w-full bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="bg-indigo-600 p-6 sm:p-8 text-center">
            <h1 class="text-3xl font-bold text-white">Account Termination Request</h1>
        </div>

        <div class="p-6 text-center sm:p-8">
            <p class="text-gray-700 text-lg mb-6 text-left leading-relaxed">
                If you no longer wish to use our services and want to permanently delete your account and associated
                data, you can request account termination by contacting our support team.
            </p>

            <div class="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-6 text-left shadow-sm">
                <p class="text-gray-600 mb-2 text-sm uppercase tracking-wide font-semibold">Please send an email to:</p>
                <a href="mailto:zodimithra@gmail.com"
                    class="text-2xl font-bold text-indigo-600 hover:text-indigo-800 transition duration-300">
                    zodimithra@gmail.com
                </a>
            </div>

            <ul class="text-left text-gray-600 mb-6 space-y-3">
                <li class="flex items-start">
                    <svg class="h-6 w-6 text-indigo-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Use the subject line: <strong>Account Termination Request</strong>.</span>
                </li>
                <li class="flex items-start">
                    <svg class="h-6 w-6 text-indigo-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>Send the email from the address registered with your Zodimithra account to verify your
                        identity.</span>
                </li>
            </ul>

            <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 text-left mb-6">
                <p class="text-sm font-bold text-yellow-800">Important Note</p>
                <p class="text-sm text-yellow-700 mt-1">Once your account is terminated, you will lose access to all
                    your connected data, services, and purchase history. This action is not reversible. Processing your
                    request may take up to 30 days.</p>
            </div>

            <div class="mt-8 border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
                &copy; {{ date('Y') }} Zodimithra. All rights reserved.
            </div>
        </div>
    </div>
</body>

</html>