import { useEffect, useRef } from 'react';
import { ABOUT_TEXT, PERSONAL_INFO, EDUCATION } from '../../utils/constants';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
    const sectionRef = useRef(null);
    const imageRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Image animation
            gsap.fromTo(
                imageRef.current,
                {
                    opacity: 0,
                    x: -100,
                    scale: 0.8,
                },
                {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 70%',
                    },
                }
            );

            // Content animation
            gsap.fromTo(
                contentRef.current.children,
                {
                    opacity: 0,
                    y: 50,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: contentRef.current,
                        start: 'top 70%',
                    },
                }
            );
        });

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="section-padding bg-white dark:bg-dark-900 relative overflow-hidden"
        >
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Title */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-dark-900 dark:text-white mb-4">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-300 mx-auto rounded-full" />
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Side - Image */}
                    <div ref={imageRef} className="relative">
                        <div className="relative w-full max-w-md mx-auto">
                            {/* Decorative Elements */}
                            <div className="absolute -top-6 -left-6 w-full h-full border-4 border-primary-500/30 rounded-2xl -z-10" />
                            <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-primary-500/20 to-primary-300/20 rounded-2xl -z-10" />

                            {/* Profile Image */}
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="/profile.png"
                                    alt={PERSONAL_INFO.name}
                                    className="w-full h-auto object-cover"
                                />
                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent" />
                            </div>

                            {/* Floating Badge */}
                            <div className="absolute -bottom-4 -right-4 glass rounded-2xl p-4 shadow-lg">
                                <div className="text-center">
                                    <p className="text-3xl font-bold gradient-text">{EDUCATION.gpa}</p>
                                    <p className="text-sm text-dark-600 dark:text-dark-400">GPA</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div ref={contentRef} className="space-y-6">
                        <div>
                            <h3 className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
                                {PERSONAL_INFO.title}
                            </h3>
                            <p className="text-lg text-dark-600 dark:text-dark-400 leading-relaxed">
                                {ABOUT_TEXT.intro}
                            </p>
                        </div>

                        <div>
                            <p className="text-lg text-dark-600 dark:text-dark-400 leading-relaxed">
                                {ABOUT_TEXT.expertise}
                            </p>
                        </div>

                        <div>
                            <p className="text-lg text-dark-600 dark:text-dark-400 leading-relaxed">
                                {ABOUT_TEXT.experience}
                            </p>
                        </div>

                        <div>
                            <p className="text-lg text-dark-600 dark:text-dark-400 leading-relaxed">
                                {ABOUT_TEXT.passion}
                            </p>
                        </div>

                        {/* Education Info */}
                        <div className="glass rounded-xl p-6 space-y-3">
                            <h4 className="text-xl font-semibold text-dark-900 dark:text-white flex items-center gap-2">
                                <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                                </svg>
                                Education
                            </h4>
                            <div>
                                <p className="text-lg font-semibold text-dark-800 dark:text-dark-200">
                                    {EDUCATION.degree} - {EDUCATION.major}
                                </p>
                                <p className="text-dark-600 dark:text-dark-400">
                                    {EDUCATION.college}
                                </p>
                                <p className="text-sm text-dark-500 dark:text-dark-500">
                                    {EDUCATION.period}
                                </p>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-4 glass rounded-xl">
                                <p className="text-3xl font-bold gradient-text">2+</p>
                                <p className="text-sm text-dark-600 dark:text-dark-400">Projects</p>
                            </div>
                            <div className="text-center p-4 glass rounded-xl">
                                <p className="text-3xl font-bold gradient-text">10+</p>
                                <p className="text-sm text-dark-600 dark:text-dark-400">Skills</p>
                            </div>
                            <div className="text-center p-4 glass rounded-xl">
                                <p className="text-3xl font-bold gradient-text">2</p>
                                <p className="text-sm text-dark-600 dark:text-dark-400">Certifications</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
