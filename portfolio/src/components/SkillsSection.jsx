import React, { memo } from 'react';
import { skillsData } from '../data/portfolioData';

// One row per category: the label on the left, the skills as chips on the right.
const SkillsSection = memo(() => {
    return (
        <section id="skills" className="py-20 bg-bg transition-colors duration-200">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-12 text-ink">
                    Technical Skills<span className="text-accent">.</span>
                </h2>
                <dl className="max-w-5xl mx-auto divide-y divide-line">
                    {skillsData.map((category) => (
                        <div key={category.title} className="grid grid-cols-1 md:grid-cols-[13rem_1fr] gap-x-8 gap-y-3 py-5">
                            <dt className="text-sm font-semibold tracking-wide uppercase text-accent md:pt-1.5">
                                {category.title}
                            </dt>
                            <dd className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1 text-sm font-medium text-ink bg-surface ring-1 ring-line rounded-full"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
});

export default SkillsSection;
