import React, { useState, useEffect, useCallback } from 'react';
import { ChevronUp } from 'lucide-react';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import PublicationsSection from './components/PublicationsSection';
import OpenSourceSection from './components/OpenSourceSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

// Browser UI colour per theme (matches --bg in index.css).
const THEME_COLORS = { light: '#F6F4EF', dark: '#161513' };

const Portfolio = () => {
    // index.html sets the `dark` class on <html> before first paint (saved choice,
    // else the system setting), so React starts from whatever is already shown.
    const [isDarkMode, setIsDarkMode] = useState(() =>
        document.documentElement.classList.contains('dark')
    );
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDarkMode);
        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', isDarkMode ? THEME_COLORS.dark : THEME_COLORS.light);
    }, [isDarkMode]);

    const toggleTheme = useCallback(() => {
        setIsDarkMode((prev) => {
            localStorage.setItem('darkMode', String(!prev));
            return !prev;
        });
    }, []);

    useEffect(() => {
        const onScroll = () => setShowScrollTop(window.scrollY > 560);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // The active section is the one crossing the middle of the viewport. Every
    // section is watched, so sections without a nav link (hero, skills, ...)
    // clear the highlight instead of leaving the previous link lit.
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { rootMargin: '-50% 0px -50% 0px' }
        );
        document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="min-h-screen bg-bg text-ink transition-colors duration-200">
            <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} activeSection={activeSection} />
            <main>
                <HeroSection />
                <AboutSection />
                <ExperienceSection />
                <ProjectsSection />
                <PublicationsSection />
                <OpenSourceSection />
                <SkillsSection />
                <EducationSection />
                <ContactSection />
            </main>
            <Footer />
            {showScrollTop && (
                <button
                    onClick={() => window.scrollTo({ top: 0 })}
                    className="fixed bottom-8 right-8 p-3 bg-accent text-white rounded-full shadow-lg hover:bg-accent-strong transition-colors z-50"
                    aria-label="Scroll to top"
                >
                    <ChevronUp size={24} />
                </button>
            )}
        </div>
    );
};

export default Portfolio;
