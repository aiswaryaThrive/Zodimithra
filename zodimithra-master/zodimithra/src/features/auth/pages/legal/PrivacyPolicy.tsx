import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useNativeApp } from "@/context/NativeAppContext";

const PrivacyPolicy: React.FC = () => {
    const navigate = useNavigate();
    const { statusBarHeight } = useNativeApp();

    return (
        <div className="min-h-screen bg-bg-primary text-text-primary font-albert px-6 py-8" style={{ paddingTop: statusBarHeight }}>
            <header className="flex items-center mb-8">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 rounded-full bg-card-bg border border-border-light shadow-sm"
                >
                    <ChevronLeft size={24} className="text-text-primary" />
                </button>
                <h1 className="text-2xl font-bold ml-4">Privacy Policy</h1>
            </header>

            <div className="space-y-6 text-text-secondary leading-relaxed pb-8">
                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">1. Introduction</h2>
                    <p>
                        Welcome to Zodimithra. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice, or our practices with regards to your personal information, please contact us.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">2. Information We Collect</h2>
                    <p>
                        We collect personal information that you voluntarily provide to us when you register on the App, express an interest in obtaining information about us or our products and Services, when you participate in activities on the App or otherwise when you contact us.
                    </p>
                    <p className="mt-2">
                        The personal information that we collect depends on the context of your interactions with us and the App, the choices you make and the products and features you use.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">3. How We Use Your Information</h2>
                    <p>
                        We use personal information collected via our App for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">4. Sharing Your Information</h2>
                    <p>
                        We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">5. Data Security</h2>
                    <p>
                        We aim to protect your personal information through a system of organizational and technical security measures. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">6. Contact Us</h2>
                    <p>
                        If you have questions or comments about this notice, you may email us at zodimithra@gmail.com.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
