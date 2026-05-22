import { portfolioData } from "../data/portfolio";

export default function Contact() {
    return (
        <section
            id="contact"
            className="py-28 px-6 max-w-6xl mx-auto"
        >

            <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl p-10 md:p-14 text-center">

                <h2 className="text-4xl font-bold text-white mb-4">
                    Let's Work Together 🚀
                </h2>

                <p className="text-slate-400 max-w-xl mx-auto mb-10 leading-7">
                    I'm open to Full Stack opportunities, collaborations and exciting projects.
                    Feel free to connect with me.
                </p>

                {/* Email */}
                <div className="mb-8">

                    <a
                        href={`mailto:${portfolioData.email}`}
                        className="text-violet-400 text-lg hover:text-violet-300 transition"
                    >
                        {portfolioData.email}
                    </a>

                </div>

                {/* Social Buttons */}

                <div className="flex justify-center flex-wrap gap-5">

                    <a
                        href={`mailto:${portfolioData.email}`}
                        className="px-6 py-3 rounded-xl bg-violet-500 hover:bg-violet-600 text-white transition"
                    >
                        ✉ Email
                    </a>

                    <a
                        href={portfolioData.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 rounded-xl border border-white/10 hover:border-violet-500 text-slate-300 hover:text-violet-400 transition"
                    >
                        💼 LinkedIn
                    </a>

                    <a
                        href={portfolioData.github}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 rounded-xl border border-white/10 hover:border-violet-500 text-slate-300 hover:text-violet-400 transition"
                    >
                        🐙 GitHub
                    </a>

                </div>

            </div>

        </section>
    );
}