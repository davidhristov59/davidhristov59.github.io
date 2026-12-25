import React, { memo } from 'react';
import { experienceData } from '../data/portfolioData';

const ExperienceSection = memo(() => {
    return (
        <section id="experience" className="py-20 bg-bg transition-colors duration-200">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-16 text-ink">
                    Experience<span className="text-accent">.</span>
                </h2>
                <div className="max-w-4xl mx-auto space-y-8">
                    {experienceData.map((exp) => (
                        <div
                            key={exp.company}
                            className="p-8 bg-surface rounded-xl shadow-lg"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-6">
                                <h3 className="text-2xl font-bold text-ink">
                                    {exp.companyLink ? (
                                        <a
                                            href={exp.companyLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-ink hover:text-accent transition-colors"
                                        >
                                            {exp.company}
                                        </a>
                                    ) : (
                                        exp.company
                                    )}
                                    {exp.companyNote && (
                                        <span className="text-base font-normal text-muted"> · {exp.companyNote}</span>
                                    )}
                                </h3>
                                {exp.location && <p className="text-sm text-muted">{exp.location}</p>}
                            </div>

                            {/* Roles, newest first; several roles at one company read as a progression. */}
                            <ol className={exp.roles.length > 1 ? 'relative border-l-2 border-line pl-6 space-y-8' : 'space-y-8'}>
                                {exp.roles.map((role) => (
                                    <li key={role.title} className="relative">
                                        {exp.roles.length > 1 && (
                                            <span className="absolute -left-[33px] top-2 w-4 h-4 rounded-full bg-accent ring-4 ring-surface" />
                                        )}
                                        <p className="text-lg text-accent font-semibold">{role.title}</p>
                                        <p className="text-sm text-muted">{role.date}</p>
                                        {role.bullets.length > 0 && (
                                            <ul className="mt-3 list-disc pl-5 space-y-2 text-muted leading-relaxed marker:text-accent">
                                                {role.bullets.map((bullet) => (
                                                    <li key={bullet}>{bullet}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});

export default ExperienceSection;
