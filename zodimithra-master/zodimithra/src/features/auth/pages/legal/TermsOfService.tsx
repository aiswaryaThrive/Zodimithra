import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const TermsOfService: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-bg-primary text-text-primary font-albert px-6 py-8">
            <header className="flex items-center mb-8">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 rounded-full bg-card-bg border border-border-light shadow-sm"
                >
                    <ChevronLeft size={24} className="text-text-primary" />
                </button>
                <h1 className="text-2xl font-bold ml-4">Terms of Service</h1>
            </header>

            <div className="space-y-6 text-text-secondary leading-relaxed pb-8">
                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">1. Acceptance of Terms</h2>
                    <p>
                        By accessing or using zodimithra, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this app.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">2. Use License</h2>
                    <p>
                        Permission is granted to temporarily access and use the zodimithra app for personal, non-commercial transitory use only. This is the grant of a license, not a transfer of title, and under this license you may not modify or copy the materials or use the materials for any commercial purpose.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">3. Disclaimer</h2>
                    <p>
                        The materials on zodimithra' app are provided on an 'as is' basis. zodimithra makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">4. Limitations</h2>
                    <p>
                        In no event shall zodimithra or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on zodimithra' app, even if zodimithra or a zodimithra authorized representative has been notified orally or in writing of the possibility of such damage.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">5. Accuracy of Materials</h2>
                    <p>
                        The materials appearing on zodimithra could include technical, typographical, or photographic errors. zodimithra does not warrant that any of the materials on its app are accurate, complete or current. zodimithra may make changes to the materials contained on its app at any time without notice.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">6. Governing Law</h2>
                    <p>
                        These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-text-primary mb-2">7. Contact Us</h2>
                    <p>
                        If you have any questions about these Terms, please contact us at @zodimithra@gmail.com.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default TermsOfService;
