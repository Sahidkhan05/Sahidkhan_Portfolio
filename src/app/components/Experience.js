import { portfolioData } from "../data/portfolio";

export default function Experience() {
    return (
        <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
            <h2 className="text-3xl font-medium text-slate-100 mb-2">
                Experience
            </h2>

            <p className="text-slate-500 text-sm mb-12">
                My professional journey
            </p>

            <div className="relative pl-6 border-l border-violet-500/20">
                {portfolioData.experience.map((exp, i) => (
                    <div key={i} className="relative mb-10">
                        <div className="absolute -left-[31px] top-2 w-4 h-4 rounded-full bg-violet-500"></div>

                        <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-5">
                            <div className="flex justify-between items-center flex-wrap gap-2">
                                <div>
                                    <h3 className="text-slate-100 font-medium">
                                        {exp.role}
                                    </h3>

                                    <p className="text-violet-400 text-sm">
                                        {exp.company}
                                    </p>
                                </div>

                                <span className="text-xs text-slate-500">
                                    {exp.duration}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}