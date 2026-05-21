import { portfolioData } from "../data/portfolio";

export default function Projects() {
    return (
        <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
            <h2 className="text-3xl font-medium text-slate-100 mb-2">
                Projects
            </h2>

            <p className="text-slate-500 text-sm mb-12">
                Some of my recent work
            </p>

            <div className="grid md:grid-cols-2 gap-6">
                {portfolioData.projects.map((project, i) => (
                    <div
                        key={i}
                        className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-6 hover:border-violet-500/20 transition-colors"
                    >
                        <h3 className="text-xl text-slate-100 font-medium mb-3">
                            {project.title}
                        </h3>

                        <p className="text-slate-400 text-sm leading-relaxed">
                            {project.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}