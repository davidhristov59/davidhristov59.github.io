import React, { memo } from 'react';
import { Award, Languages } from 'lucide-react';
import { educationData, certificationsData, languagesData } from '../data/portfolioData';

const Coursework = ({ courses }) => (
    <div className="flex flex-wrap gap-2 mt-3">
        {courses.map((course) => (
            <span key={course} className="px-3 py-1 bg-accent/10 text-muted rounded-full text-sm font-medium">
                {course}
            </span>
        ))}
    </div>
);

// Education, with certifications and languages as a short list underneath.
const EducationSection = memo(() => {
    return (
        <section id="education" className="py-20 bg-surface transition-colors duration-200">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-16 text-ink">
                    Education<span className="text-accent">.</span>
                </h2>
                <div className="max-w-4xl mx-auto space-y-8">
                    {educationData.map((edu) => (
                        <div key={edu.degree} className="p-8 bg-bg rounded-xl shadow-lg">
                            <div className="flex justify-between items-start gap-4 mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-ink mb-2">{edu.institution}</h3>
                                    {edu.university && <p className="text-muted mb-2">{edu.university}</p>}
                                    <p className="text-lg text-accent font-medium mb-1">{edu.degree}</p>
                                    <p className="text-sm text-muted">{edu.location}</p>
                                </div>
                                {edu.status && (
                                    <span className="flex-shrink-0 px-4 py-2 text-sm font-semibold bg-accent/10 text-accent rounded-full">
                                        {edu.status}
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-muted mb-6">{edu.date}</p>
                            {edu.thesis && (
                                <div className="mb-6">
                                    <p className="text-muted">
                                        <span className="font-bold text-ink">Thesis: </span>
                                        {edu.thesis}
                                    </p>
                                    {edu.thesisGrade && (
                                        <p className="text-muted mt-2">
                                            <span className="font-bold text-ink">Grade: </span>
                                            <span className="font-semibold text-accent">{edu.thesisGrade}</span>
                                        </p>
                                    )}
                                </div>
                            )}
                            {edu.coursework && (
                                <div>
                                    <h4 className="text-lg font-bold text-ink">Relevant Coursework</h4>
                                    <Coursework courses={edu.coursework} />
                                </div>
                            )}
                        </div>
                    ))}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 p-8 bg-bg rounded-xl shadow-lg">
                            <h3 className="flex items-center gap-2 text-lg font-bold text-ink mb-4">
                                <Award className="w-5 h-5 text-accent" />
                                Certifications
                            </h3>
                            <ul className="list-disc pl-5 space-y-2 text-muted marker:text-accent">
                                {certificationsData.map((cert) => (
                                    <li key={cert}>{cert}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="p-8 bg-bg rounded-xl shadow-lg">
                            <h3 className="flex items-center gap-2 text-lg font-bold text-ink mb-4">
                                <Languages className="w-5 h-5 text-accent" />
                                Languages
                            </h3>
                            <ul className="space-y-2">
                                {languagesData.map((lang) => (
                                    <li key={lang.name} className="flex justify-between gap-4">
                                        <span className="text-ink font-medium">{lang.name}</span>
                                        <span className="text-muted">{lang.level}</span>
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

export default EducationSection;
