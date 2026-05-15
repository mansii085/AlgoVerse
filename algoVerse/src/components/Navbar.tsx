import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { useTheme } from "../context/ThemeContext";

const Navbar: React.FC = () => {
    const { darkMode, toggleDarkMode } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    
    const navItems = [
        { name: "Home", path: "/" },
        { name: "Categories", path: "/category" },
        { name: "Problems", path: "/problems" },
        { name: "Study Flow", path: "/study-flow" },
        { name: "Interview", path: "/interview" },
        { name: "About", path: "/about" },
    ];

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark backdrop-blur-sm shadow-sm">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 py-4">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-3">
                    <img src={logo} alt="AlgoVerse" className="h-10 w-auto" />
                </Link>

                {/* Desktop Navigation Links */}
                <ul className="hidden md:flex items-center space-x-8">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <NavLink 
                                to={item.path} 
                                className={({ isActive }) => 
                                    `text-sm font-medium transition ${
                                        isActive 
                                            ? "text-primary dark:text-primary" 
                                            : "text-subtext-light dark:text-subtext-dark hover:text-primary dark:hover:text-primary"
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Right Side Actions */}
                <div className="flex items-center gap-3">
                    {/* Dark Mode Toggle */}
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-full text-subtext-light dark:text-subtext-dark hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                        aria-label="Toggle dark mode"
                    >
                        <span className="material-symbols-outlined">
                            {darkMode ? 'light_mode' : 'dark_mode'}
                        </span>
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-subtext-light dark:text-subtext-dark hover:bg-gray-100 dark:hover:bg-gray-800"
                        aria-label="Toggle menu"
                    >
                        <span className="material-symbols-outlined">
                            {mobileMenuOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark">
                    <ul className="px-4 py-4 space-y-3">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <NavLink 
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) => 
                                        `block py-2 px-3 rounded-lg text-sm font-medium transition ${
                                            isActive 
                                                ? "bg-primary/10 text-primary" 
                                                : "text-subtext-light dark:text-subtext-dark hover:bg-gray-100 dark:hover:bg-gray-800"
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;