import { portfolioData } from "../data/portfolio";

export default function Contact() {
    return (
        <section id="contact" className="py-24 px-6 max-w-5xl mx-auto">
            <div className="bg-violet-500/[0.06] border border-violet-500/20 rounded-2xl p-10 text-center">

                <h2 className="text-3xl font-medium text-slate-100 mb-3">
                    Let's work together
                </h2>

                <p className="text-slate-400 mb-8">
                    Open for Full Stack opportunities and freelance work.
                </p>

                <div className="flex justify-center gap-4 flex-wrap">

                    <a
                        href={`mailto:${portfolioData.email}`}
                        className="border border-violet-500/30 px-5 py-3 rounded-lg text-violet-400"
                    >
                        ✉️ Email
                    </a>

                    <a
                        href={portfolioData.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="border border-violet-500/30 px-5 py-3 rounded-lg text-violet-400"
                    >
                        💼 LinkedIn
                    </a>

                    <a
                        href={portfolioData.github}
                        target="_blank"
                        rel="noreferrer"
                        className="border border-violet-500/30 px-5 py-3 rounded-lg text-violet-400"
                    >
                        🐙 GitHub
                    </a>

                </div>
            </div>
        </section>
    );
}