import React, { memo } from 'react';
import { BookOpen, ExternalLink, Users } from 'lucide-react';
import { publicationsData, researchRolesData } from '../data/portfolioData';

const OWN_NAME = 'D. Hristov';

const PublicationsSection = memo(() => {
    return (
        <section id="publications" className="py-20 bg-bg transition-colors duration-200">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-16 text-ink">
                    Research &amp; Publications<span className="text-accent">.</span>
                </h2>
                <div className="max-w-4xl mx-auto space-y-6">
                    {publicationsData.map((pub) => (
                        <div
                            key={pub.title}
                            className="p-6 bg-surface rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mr-4">
                                    <BookOpen className="w-6 h-6 text-accent" />
                                </div>
                                <div className="flex-grow">
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                                        <h3 className="text-lg font-semibold text-ink">
                                            {pub.link ? (
                                                <a
                                                    href={pub.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-ink hover:text-accent transition-colors"
                                                >
                                                    {pub.title}
                                                    <ExternalLink className="inline-block w-4 h-4 ml-1.5 -mt-0.5 text-accent" />
                                                </a>
                                            ) : (
                                                pub.title
                                            )}
                                        </h3>
                                        <span className="self-start flex-shrink-0 px-3 py-1 text-xs font-semibold bg-accent/10 text-accent rounded-full">
                                            {pub.status}
                                        </span>
                                    </div>
                                    {pub.authors.length > 0 && (
                                    <p className="text-sm text-muted mb-1">
                                        {pub.authors.map((author, i) => (
                                            <React.Fragment key={author}>
                                                {i > 0 && ', '}
                                                {author === OWN_NAME ? (
                                                    <span className="font-semibold text-ink">{author}</span>
                                                ) : (
                                                    author
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </p>
                                    )}
                                    {pub.venue && (
                                        <p className="text-sm italic text-muted">
                                            {pub.venueLink ? (
                                                <a
                                                    href={pub.venueLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-muted hover:text-accent underline decoration-line underline-offset-2 transition-colors"
                                                >
                                                    {pub.venue}
                                                </a>
                                            ) : (
                                                pub.venue
                                            )}
                                        </p>
                                    )}
                                    {pub.note && <p className="text-sm text-muted mt-2">{pub.note}</p>}
                                </div>
                            </div>
                        </div>
                    ))}

                    {researchRolesData.map((role) => (
                        <div
                            key={role.organization}
                            className="p-6 bg-surface rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mr-4">
                                    <Users className="w-6 h-6 text-accent" />
                                </div>
                                <div className="flex-grow">
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                                        <h3 className="text-lg font-semibold text-ink">
                                            {role.role},{' '}
                                            <a
                                                href={role.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-accent hover:text-accent-strong transition-colors"
                                            >
                                                {role.organization}
                                            </a>
                                        </h3>
                                        <span className="self-start flex-shrink-0 text-sm text-muted">
                                            {role.date}
                                        </span>
                                    </div>
                                    <p className="text-sm italic text-muted mb-1">{role.subtitle}</p>
                                    <p className="text-sm text-muted mt-2">{role.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});

export default PublicationsSection;
