import React, { memo, useState, useRef, useEffect } from 'react';
import { ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import { projectsData, projectGroups } from '../data/portfolioData';

// Tags shown on a featured card; the rest appear as "+N" (the popup shows all of them).
const MAX_TAGS = 4;

const featuredProjects = projectsData.filter((p) => p.featured);
const groupedProjects = projectGroups.map((group) => ({
    group,
    projects: projectsData.filter((p) => !p.featured && p.group === group),
}));

const Tag = ({ children }) => (
    <span className="px-2.5 py-0.5 text-xs font-medium bg-line text-muted rounded-full">
        {children}
    </span>
);

const Badge = ({ children }) => (
    <span className="inline-block px-2.5 py-0.5 text-xs font-semibold bg-accent/10 text-accent rounded-full">
        {children}
    </span>
);

// GitHub and live-site links. `relative z-10` keeps them clickable above a card's
// full-size click area.
const ProjectLinks = ({ project, className = '' }) => {
    if (!project.link && !project.website) return null;
    const linkClass =
        'relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent transition-colors';
    return (
        <div className={`flex items-center gap-4 ${className}`}>
            {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <Github className="w-4 h-4" />
                    Code
                </a>
            )}
            {project.website && (
                <a href={project.website} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <ExternalLink className="w-4 h-4" />
                    Live
                </a>
            )}
        </div>
    );
};

// A featured project. The whole card opens the details popup: the title button's
// ::after covers the card, and the links sit above it.
const FeaturedCard = ({ project, onOpen }) => {
    const tags = project.tags ?? [];
    const hiddenTagCount = Math.max(0, tags.length - MAX_TAGS);

    return (
        <article className="group relative flex flex-col h-full p-6 rounded-2xl bg-bg ring-1 ring-line hover:ring-accent/60 hover:shadow-xl transition-all duration-200">
            {project.badge && (
                <div className="mb-3">
                    <Badge>{project.badge}</Badge>
                </div>
            )}

            <h3 className="text-lg font-bold leading-snug text-ink">
                <button
                    type="button"
                    onClick={() => onOpen(project)}
                    aria-haspopup="dialog"
                    className="text-left p-0 bg-transparent border-0 rounded-none font-bold text-inherit group-hover:text-accent transition-colors after:absolute after:inset-0 after:rounded-2xl after:content-['']"
                >
                    {project.title}
                </button>
            </h3>

            <p className="mt-2 text-sm text-muted leading-relaxed">{project.summary}</p>

            <div className="flex flex-wrap gap-1.5 mt-4">
                {tags.slice(0, MAX_TAGS).map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                ))}
                {hiddenTagCount > 0 && (
                    <span className="px-1 py-0.5 text-xs font-medium text-muted">+{hiddenTagCount}</span>
                )}
            </div>

            <div className="mt-auto pt-5 flex items-center justify-between gap-4">
                <ProjectLinks project={project} />
                <span className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-accent">
                    Details
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
            </div>
        </article>
    );
};

// One line in the "More projects" list: the title and summary open the popup.
const ProjectRow = ({ project, onOpen }) => (
    <li className="flex items-start gap-3 py-3">
        <button
            type="button"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            className="group flex-1 min-w-0 text-left p-0 bg-transparent border-0 rounded-none"
        >
            <span className="block font-semibold text-ink group-hover:text-accent transition-colors">
                {project.title}
            </span>
            <span className="block mt-0.5 text-sm text-muted leading-snug">{project.summary}</span>
        </button>
        {project.link && (
            <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="flex-shrink-0 mt-0.5 text-muted hover:text-accent transition-colors"
            >
                <Github className="w-4 h-4" />
            </a>
        )}
    </li>
);

// Full project details in a native <dialog>: Escape, the close button or a
// click on the backdrop closes it, and focus stays inside while it is open.
const ProjectModal = ({ project, onClose }) => {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog.open) dialog.showModal();
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        // No dialog.close() here: unmounting removes the dialog anyway, and its
        // close event would immediately re-close it under StrictMode.
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            onClick={(e) => {
                if (e.target === dialogRef.current) onClose();
            }}
            aria-labelledby="project-modal-title"
            className="p-0 m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[85vh] rounded-2xl border-0 bg-transparent text-ink backdrop:bg-black/60"
        >
            <div className="bg-surface rounded-2xl shadow-2xl ring-1 ring-line">
                {project.image && (
                    <img
                        src={project.image}
                        srcSet={project.imageSrcSet}
                        sizes="(min-width: 704px) 672px, 100vw"
                        alt={project.title}
                        decoding="async"
                        className="w-full max-h-72 object-cover object-top rounded-t-2xl"
                    />
                )}

                <div className="p-6 md:p-8">
                    <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                            {project.badge && (
                                <div className="mb-2">
                                    <Badge>{project.badge}</Badge>
                                </div>
                            )}
                            <h3 id="project-modal-title" className="text-2xl font-bold text-ink">
                                {project.title}
                            </h3>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close"
                            className="flex-shrink-0 p-2 -m-2 text-muted hover:text-accent bg-transparent border-0 rounded-full"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <p className="text-muted leading-relaxed mb-6">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                        {(project.tags ?? []).map((tag) => (
                            <Tag key={tag}>{tag}</Tag>
                        ))}
                    </div>

                    <ProjectLinks project={project} />
                </div>
            </div>
        </dialog>
    );
};

const ProjectsSection = memo(() => {
    const [openProject, setOpenProject] = useState(null);

    return (
        <section id="projects" className="py-20 bg-surface transition-colors duration-200">
            <div className="container mx-auto px-4 max-w-7xl">
                <h2 className="text-4xl font-bold text-center mb-4 text-ink">
                    Projects<span className="text-accent">.</span>
                </h2>
                <p className="text-center text-muted mb-12 max-w-2xl mx-auto">
                    Selected work first, then the rest by area. Open any project for the full write-up.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {featuredProjects.map((project) => (
                        <FeaturedCard key={project.title} project={project} onOpen={setOpenProject} />
                    ))}
                </div>

                <h3 className="text-2xl font-bold text-ink mt-20 mb-8 text-center">More projects</h3>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-10">
                    {groupedProjects.map(({ group, projects }) => (
                        <div key={group}>
                            <h4 className="text-xs font-semibold tracking-widest uppercase text-accent pb-2 border-b-2 border-line">
                                {group}
                            </h4>
                            <ul className="divide-y divide-line">
                                {projects.map((project) => (
                                    <ProjectRow key={project.title} project={project} onOpen={setOpenProject} />
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {openProject && (
                <ProjectModal
                    key={openProject.title}
                    project={openProject}
                    onClose={() => setOpenProject(null)}
                />
            )}
        </section>
    );
});

export default ProjectsSection;
