import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import logo from "../../assets/images/logo.png";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/#features" },
    { name: "Plant Library", path: "/plants" },
    { name: "AI Assistant", path: "/assistant" },
    { name: "About", path: "/#about" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    // Handle navigation to sections on the Home page
    useEffect(() => {
        if (location.pathname === "/" && location.hash) {
            const element = document.getElementById(
                location.hash.substring(1)
            );

            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                }, 100);
            }
        }
    }, [location]);

    // Go to Home and scroll to top
    const handleHomeClick = () => {
        setMenuOpen(false);

        if (location.pathname === "/") {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    };

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">

            <nav className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

                {/* Logo */}

                <Link
                    to="/"
                    className="flex items-center gap-3"
                    onClick={handleHomeClick}
                >
                    <img
                        src={logo}
                        alt="Plantify"
                        className="h-14 w-auto"
                    />

                    <span className="text-2xl font-bold text-[#2E7D32]">
                        Plantify
                    </span>
                </Link>


                {/* Desktop Links */}

                <ul className="hidden lg:flex items-center gap-8">

                    {navLinks.map((item) => (

                        <li key={item.name}>

                            {item.name === "Home" ? (

                                <Link
                                    to="/"
                                    onClick={handleHomeClick}
                                    className="text-gray-700 font-medium hover:text-[#2E7D32] transition-colors duration-300"
                                >
                                    Home
                                </Link>

                            ) : (

                                <Link
                                    to={item.path}
                                    className="text-gray-700 font-medium hover:text-[#2E7D32] transition-colors duration-300"
                                >
                                    {item.name}
                                </Link>

                            )}

                        </li>

                    ))}

                </ul>


                {/* Desktop Buttons */}

                <div className="hidden lg:flex items-center gap-4">

                    <button className="font-medium text-gray-700 hover:text-[#2E7D32] transition">
                        Login
                    </button>

                    <Link
                        to="/assistant"
                        className="bg-[#2E7D32] hover:bg-[#256C2A] text-white px-5 py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                    >
                        Get Started
                    </Link>

                </div>


                {/* Mobile Menu Button */}

                <button
                    className="lg:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? (
                        <X size={30} />
                    ) : (
                        <Menu size={30} />
                    )}
                </button>

            </nav>


            {/* Mobile Menu */}

            {menuOpen && (

                <div className="lg:hidden bg-white border-t border-gray-200">

                    <div className="px-6 py-6 flex flex-col gap-5">

                        {navLinks.map((item) => (

                            <Link
                                key={item.name}
                                to={item.path}
                                className="text-gray-700 font-medium"
                                onClick={() => {
                                    setMenuOpen(false);

                                    if (item.name === "Home") {
                                        window.scrollTo({
                                            top: 0,
                                            behavior: "smooth",
                                        });
                                    }
                                }}
                            >
                                {item.name}
                            </Link>

                        ))}

                        <hr />

                        <button className="text-left font-medium">
                            Login
                        </button>

                        <Link
                            to="/assistant"
                            className="bg-[#2E7D32] text-white py-3 rounded-xl font-semibold text-center"
                            onClick={() => setMenuOpen(false)}
                        >
                            Get Started
                        </Link>

                    </div>

                </div>

            )}

        </header>
    );
}