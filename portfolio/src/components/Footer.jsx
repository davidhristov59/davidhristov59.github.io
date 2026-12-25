import React, { memo } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { socialLinks } from '../data/portfolioData';

const Footer = memo(() => {
    return (
        <footer className="bg-[#141414] dark:bg-[#0e0d0c] text-[#ece9e2] py-12 transition-colors duration-200">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="text-2xl font-bold mb-4 md:mb-0">
                        David<span className="text-accent">.</span>
                    </div>
                    <div className="flex space-x-6">
                        <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-accent transition-colors">
                            <Github size={24} />
                        </a>
                        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-accent transition-colors">
                            <Linkedin size={24} />
                        </a>
                        <a href={`mailto:${socialLinks.email}`} aria-label="Email" className="hover:text-accent transition-colors">
                            <Mail size={24} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
});

export default Footer;
