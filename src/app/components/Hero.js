import { portfolioData } from "../data/portfolio";

export default function Hero() {
    return (
        <section
            id="about"
            className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
        >
            {/* Background blur effects */}
            <div className="absolute top-32 left-10 w-72 h-72 bg-violet-600/20 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500/20 blur-[100px] rounded-full"></div>

            <div className="relative z-10 max-w-5xl mx-auto text-center">

            

                {/* Heading */}
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight text-white">

                    Hi, I'm <br />

                    <span className="bg-gradient-to-r from-violet-400 to-blue-500 bg-clip-text text-transparent">
                        {portfolioData.name}
                    </span>

                </h1>

                {/* Job Title */}
                <p className="text-xl md:text-2xl text-slate-300 mt-6">
                    {portfolioData.title}
                </p>

                {/* Summary */}
                <p className="text-slate-400 max-w-2xl mx-auto mt-6 leading-8 text-base md:text-lg">
                    {portfolioData.summary}
                </p>

                {/* Buttons */}
                <div className="flex justify-center gap-4 mt-10 flex-wrap">

                    <a
                        href="#projects"
                        className="bg-violet-500 hover:bg-violet-600 text-white px-8 py-4 rounded-xl transition-all duration-300"
                    >
                        View Projects
                    </a>

                    <a
                        href={portfolioData.github}
                        target="_blank"
                        rel="noreferrer"
                        className="border border-violet-500/30 hover:bg-violet-500/10 text-violet-400 px-8 py-4 rounded-xl transition-all duration-300"
                    >
                        GitHub
                    </a>

                    <a
                        href="/resume.pdf"
                        target="_blank"
                        className="border border-slate-700 hover:border-violet-400 text-white px-8 py-4 rounded-xl transition-all duration-300"
                    >
                        Resume
                    </a>

                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mt-20">

                    <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6">
                        <h2 className="text-3xl font-bold text-violet-400">
                            1.5+
                        </h2>
                        <p className="text-slate-400 text-sm mt-2">
                            Years Experience
                        </p>
                    </div>

                    <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6">
                        <h2 className="text-3xl font-bold text-violet-400">
                            8+
                        </h2>
                        <p className="text-slate-400 text-sm mt-2">
                            Projects
                        </p>
                    </div>

                    <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6">
                        <h2 className="text-3xl font-bold text-violet-400">
                            15+
                        </h2>
                        <p className="text-slate-400 text-sm mt-2">
                            Technologies
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}