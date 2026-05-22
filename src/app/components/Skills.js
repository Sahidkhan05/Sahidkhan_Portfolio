import { portfolioData } from "../data/portfolio";

export default function Skills() {
    return (
        <section className="py-28 px-6 max-w-6xl mx-auto">

            <div className="text-center mb-14">
                <h2 className="text-4xl font-bold text-white">
                    Skills & Technologies
                </h2>

                <p className="text-slate-400 mt-4">
                    Technologies I use to build scalable applications
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">

                {portfolioData.skills.map((skill, i) => (

                    <div
                        key={i}
                        className="
                        px-6 py-3
                        bg-white/[0.03]
                        border border-white/10
                        rounded-full
                        text-slate-300
                        hover:border-violet-500
                        hover:bg-violet-500/10
                        hover:text-violet-300
                        hover:scale-105
                        transition-all
                        duration-300
                        cursor-pointer
                        "
                    >
                        {skill}
                    </div>

                ))}

            </div>

        </section>
    );
}