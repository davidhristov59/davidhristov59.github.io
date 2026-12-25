import React, { memo } from 'react';
import photoImg from '../assets/img/photo-800.webp';
import { interestsData } from '../data/portfolioData';

const AboutSection = memo(() => {
    return (
        <section id="about" className="py-20 bg-surface transition-colors duration-200">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-16 text-ink">
                    About Me<span className="text-accent">.</span>
                </h2>
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 items-center">
                    <div className="md:col-span-2 flex justify-center">
                        <img
                            src={photoImg}
                            alt="David Hristov"
                            width="800"
                            height="1199"
                            loading="lazy"
                            decoding="async"
                            className="w-full max-w-sm h-auto rounded-2xl ring-1 ring-line shadow-2xl shadow-ink/10 dark:shadow-black/40"
                        />
                    </div>
                    <div className="md:col-span-3 space-y-5 text-muted leading-relaxed text-lg">
                        <p>
                            I'm <span className="font-semibold text-ink">David Hristov</span>, a Junior
                            Machine Learning Engineer at <span className="font-semibold text-ink">Loka</span>,
                            based in Skopje, Macedonia, and pursuing an MSc in Data Science at FCSE with a
                            focus on Intelligent Systems.
                        </p>
                        <p>
                            I build GenAI solutions across the whole ML lifecycle, from experimentation
                            and fine-tuning to application development and deployment. Lately my focus is on
                            <span className="font-semibold text-ink"> LLMs &amp; multi-agent systems</span>,
                            <span className="font-semibold text-ink"> RAG &amp; evaluation</span>,
                            <span className="font-semibold text-ink"> knowledge graphs</span> and
                            <span className="font-semibold text-ink"> MLOps</span>.
                        </p>
                        <div className="pt-2">
                            <h3 className="text-sm font-semibold tracking-wide uppercase text-accent mb-3">
                                Interests
                            </h3>
                            <ul className="flex flex-wrap gap-2">
                                {interestsData.map((interest) => (
                                    <li
                                        key={interest}
                                        className="px-3 py-1 text-sm font-medium text-ink bg-bg ring-1 ring-line rounded-full"
                                    >
                                        {interest}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default AboutSection;
