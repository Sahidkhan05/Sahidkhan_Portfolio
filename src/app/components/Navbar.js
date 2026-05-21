export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-[#080810]/80 backdrop-blur border-b border-white/5">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-semibold text-violet-400">
                    Sahid Khan
                </h1>

                <nav className="flex gap-6 text-sm text-slate-300">
                    <a
                        href="#about"
                        className="hover:text-violet-400 transition-colors"
                    >
                        About
                    </a>

                    <a
                        href="#experience"
                        className="hover:text-violet-400 transition-colors"
                    >
                        Experience
                    </a>

                    <a
                        href="#projects"
                        className="hover:text-violet-400 transition-colors"
                    >
                        Projects
                    </a>

                    <a
                        href="#contact"
                        className="hover:text-violet-400 transition-colors"
                    >
                        Contact
                    </a>
                </nav>
            </div>
        </header>
    );
}