import React, { useState, memo } from 'react';
import { Github, Linkedin, Mail, Sun, Moon, Menu, X } from 'lucide-react';
import { navLinks, socialLinks } from '../data/portfolioData';

const iconLinkClass = 'text-muted hover:text-accent transition-colors';

const Navbar = memo(({ isDarkMode, toggleTheme, activeSection }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const themeLabel = isDarkMode ? 'Switch to light mode' : 'Switch to dark mode';

    const linkClass = (href) =>
        `font-medium transition-colors ${
            activeSection === href.slice(1) ? 'text-accent' : 'text-muted hover:text-accent'
        }`;

    return (
        <nav className="fixed top-0 left-0 right-0 bg-bg/90 backdrop-blur border-b border-line z-50 transition-colors duration-200">
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <a href="#top" className="text-2xl md:text-3xl font-bold text-ink hover:text-accent transition-colors">
                        David<span className="text-accent">.</span>
                    </a>

                    {/* Desktop navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map(({ href, text }) => (
                            <a key={href} href={href} className={linkClass(href)}>
                                {text}
                            </a>
                        ))}
                    </div>

                    {/* Desktop: theme toggle and social links */}
                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            aria-label={themeLabel}
                            title={themeLabel}
                            className={`${iconLinkClass} p-1 bg-transparent border-none`}
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <span className="w-px h-5 bg-line" aria-hidden="true" />
                        <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLinkClass}>
                            <Github size={20} />
                        </a>
                        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLinkClass}>
                            <Linkedin size={20} />
                        </a>
                        <a href={`mailto:${socialLinks.email}`} aria-label="Email" className={iconLinkClass}>
                            <Mail size={20} />
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsMobileMenuOpen((open) => !open)}
                        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-menu"
                        className="md:hidden text-muted p-2 bg-transparent border-none"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile menu */}
                {isMobileMenuOpen && (
                    <div id="mobile-menu" className="md:hidden mt-4 pb-2 border-t border-line">
                        <div className="flex flex-col space-y-4 mt-4">
                            {navLinks.map(({ href, text }) => (
                                <a key={href} href={href} onClick={() => setIsMobileMenuOpen(false)} className={linkClass(href)}>
                                    {text}
                                </a>
                            ))}
                            <button
                                onClick={toggleTheme}
                                className="text-left text-muted font-medium bg-transparent border-none p-0"
                            >
                                {isDarkMode ? 'Light mode' : 'Dark mode'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
});

export default Navbar;
