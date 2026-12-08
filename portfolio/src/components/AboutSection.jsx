import React, { memo } from 'react';
import photoImg from '../assets/img/photo-800.webp';

const AboutSection = memo(() => {
    return (
        <section id="about" className="py-20 bg-bg transition-colors duration-200">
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
                            I'm <span className="font-semibold text-ink">David Hristov</span>, a Machine
                            Learning &amp; Software Engineer based in Skopje, Macedonia, currently pursuing
                            an MSc in Data Science at FCSE.
                        </p>
                        <p>
                            I design, train and deploy reliable AI systems — from traditional ML and deep
                            learning to NLP and agentic LLM applications. Lately my focus is on
                            <span className="font-semibold text-ink"> LLMs &amp; multi-agent systems</span>,
                            <span className="font-semibold text-ink"> RAG &amp; evaluation</span>,
                            <span className="font-semibold text-ink"> knowledge graphs</span> and
                            <span className="font-semibold text-ink"> MLOps</span>.
                        </p>
                        <p>
                            Previously I've worked as an ML Intern at Loka and a Software Engineering Intern
                            at Inteligenta, and I have two published research papers.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default AboutSection;
