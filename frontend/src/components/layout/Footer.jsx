import logo from "../../assets/images/logo.png";

export default function Footer() {
    return (
        <footer className="bg-[#111827] text-gray-300">

            <div className="max-w-7xl mx-auto px-6 py-14">

                <div className="flex flex-col md:flex-row justify-between gap-10">

                    <div>

                        <img
                            src={logo}
                            className="h-14"
                            alt="Plantify"
                        />

                        <p className="mt-5 max-w-sm text-gray-400">

                            AI-powered plant recommendations made simple.

                        </p>

                    </div>

                    <div className="grid grid-cols-2 gap-12">

                        <div>

                            <h4 className="font-semibold text-white mb-4">

                                Product

                            </h4>

                            <ul className="space-y-3">

                                <li>Plant Library</li>

                                <li>AI Assistant</li>

                                <li>Recommendations</li>

                            </ul>

                        </div>

                        <div>

                            <h4 className="font-semibold text-white mb-4">

                                Company

                            </h4>

                            <ul className="space-y-3">

                                <li>About</li>

                                <li>Contact</li>

                                <li>GitHub</li>

                            </ul>

                        </div>

                    </div>

                </div>

                <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500">

                    © 2026 Plantify. All rights reserved.

                </div>

            </div>

        </footer>
    );
}