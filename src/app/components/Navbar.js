"use client";

import { useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Experience", href: "#experience" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-[#080810]/80 backdrop-blur-lg border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

                {/* Logo */}
                <div>
                    <h1 className="text-2xl font-bold">
                        <span className="text-white">Sahid</span>{" "}
                        <span className="text-violet-400">Khan</span>
                    </h1>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">

                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="relative hover:text-violet-400 transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-violet-400 after:transition-all hover:after:w-full"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="/resume.pdf"
                        target="_blank"
                        className="bg-violet-500 hover:bg-violet-600 text-white px-5 py-2 rounded-lg transition"
                    >
                        Resume
                    </a>

                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-[#111] border-t border-white/10 px-6 py-6">

                    <div className="flex flex-col gap-5">

                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="text-slate-300 hover:text-violet-400"
                            >
                                {link.name}
                            </a>
                        ))}

                        <a
                            href="/resume.pdf"
                            target="_blank"
                            className="bg-violet-500 text-center py-3 rounded-lg"
                        >
                            Resume
                        </a>

                    </div>

                </div>
            )}
        </header>
    );
}