import { portfolioData } from "../data/portfolio";

export default function Hero() {
    return (
        <section
            id="about"
            className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20"
        >
            <span className="inline-block bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs px-4 py-1.5 rounded-full mb-6">
                {portfolioData.education}
            </span>

            <h1 className="text-5xl md:text-7xl font-medium text-slate-100 mb-4">
                Hi, I'm{" "}
                <span className="text-violet-400">
                    {portfolioData.name}
                </span>
            </h1>

            <p className="text-xl text-slate-400 mb-4">
                {portfolioData.title}
            </p>

            <p className="text-slate-500 max-w-xl leading-relaxed mb-10">
                {portfolioData.summary}
            </p>

            <div className="flex gap-4 flex-wrap justify-center">
                <a
                    href="#projects"
                    className="bg-violet-500 hover:bg-violet-600 px-6 py-3 rounded-lg"
                >
                    View Projects
                </a>

                <a
                    href={portfolioData.github}
                    target="_blank"
                    className="border border-violet-500/30 text-violet-400 px-6 py-3 rounded-lg"
                >
                    GitHub Profile
                </a>
            </div>
        </section>
    );
}