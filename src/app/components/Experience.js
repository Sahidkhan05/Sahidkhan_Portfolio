import { portfolioData } from "../data/portfolio";

export default function Experience() {
    return (
        <section
            id="experience"
            className="py-28 px-6 max-w-6xl mx-auto"
        >
            <div className="text-center mb-16">

                <h2 className="text-4xl font-bold text-white">
                    Experience
                </h2>

                <p className="text-slate-400 mt-4">
                    My professional journey & growth
                </p>

            </div>

            <div className="relative border-l border-violet-500/20 ml-4">

                {portfolioData.experience.map((exp, i) => (
                    <div
                        key={i}
                        className="mb-10 ml-8 relative"
                    >

                        {/* Timeline Dot */}
                        <div className="absolute -left-[43px] top-7">

                            <div className="w-5 h-5 bg-violet-500 rounded-full border-4 border-[#080810]"></div>

                        </div>

                        {/* Card */}
                        <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300">

                            <div className="flex justify-between items-start flex-wrap gap-4">

                                <div>

                                    <div className="flex items-center gap-3">

                                        <h3 className="text-xl font-semibold text-white">
                                            {exp.role}
                                        </h3>

                                        {exp.current && (
                                            <span className="bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full text-xs">
                                                Current
                                            </span>
                                        )}

                                    </div>

                                    <p className="text-violet-400 mt-2">
                                        {exp.company}
                                    </p>

                                </div>

                                <div className="text-sm text-slate-400 bg-white/5 px-4 py-2 rounded-lg">
                                    {exp.duration}
                                </div>

                            </div>

                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
}