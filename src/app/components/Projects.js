import { portfolioData } from "../data/portfolio";

export default function Projects() {
    return (
        <section
            id="projects"
            className="py-28 px-6 max-w-6xl mx-auto"
        >

            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-white">
                    Featured Projects
                </h2>

                <p className="text-slate-400 mt-4">
                    Some projects I've built recently
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">

                {portfolioData.projects.map((project, i) => (

                    <div
                        key={i}
                        className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-violet-500/40 hover:-translate-y-2 transition-all duration-300"
                    >

                        <h3 className="text-2xl font-semibold text-white mb-3">
                            {project.title}
                        </h3>

                        <p className="text-slate-400 text-sm leading-7 mb-5">
                            {project.description}
                        </p>

                        {/* Tech stack */}
                        <div className="flex flex-wrap gap-2 mb-6">

                            {project.tech?.map((item, index) => (
                                <span
                                    key={index}
                                    className="text-xs px-3 py-1 rounded-full bg-violet-500/10 text-violet-300"
                                >
                                    {item}
                                </span>
                            ))}

                        </div>

                        {/* Buttons */}
                        <div className="flex gap-4">

                            <a
                                href={project.github}
                                target="_blank"
                                className="px-5 py-2 rounded-lg border border-violet-500/30 text-violet-400 hover:bg-violet-500/10"
                            >
                                GitHub
                            </a>

                            <a
                                href={project.live}
                                target="_blank"
                                className="px-5 py-2 rounded-lg bg-violet-500 text-white hover:bg-violet-600"
                            >
                                Live Demo
                            </a>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
}