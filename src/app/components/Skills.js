import { portfolioData } from "../data/portfolio";

export default function Skills() {
    return (
        <section className="py-24 px-6 max-w-5xl mx-auto">
            <h2 className="text-3xl font-medium text-slate-100 mb-2">
                Skills
            </h2>

            <p className="text-slate-500 text-sm mb-12">
                Technologies I work with
            </p>

            <div className="flex flex-wrap gap-4">
                {portfolioData.skills.map((skill, i) => (
                    <div
                        key={i}
                        className="px-5 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-slate-300 hover:border-violet-500/20 transition-colors"
                    >
                        {skill}
                    </div>
                ))}
            </div>
        </section>
    );
}