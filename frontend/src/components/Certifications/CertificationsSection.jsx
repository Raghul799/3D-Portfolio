import { useEffect, useRef } from 'react';
import { CERTIFICATIONS } from '../../utils/constants';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CertificationsSection = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Title animation
            gsap.fromTo(
                titleRef.current,
                {
                    opacity: 0,
                    y: 50,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 70%',
                    },
                }
            );

            // Cards stagger animation
            gsap.fromTo(
                cardsRef.current,
                {
                    opacity: 0,
                    y: 50,
                    scale: 0.9,
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.6,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 60%',
                    },
                }
            );
        });

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="certifications"
            ref={sectionRef}
            className="section-padding bg-dark-50 dark:bg-dark-950 relative overflow-hidden"
        >
            {/* Background Decoration */}
            <div className="absolute top-0 left-1/2 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Title */}
                <div ref={titleRef} className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-dark-900 dark:text-white mb-4">
                        <span className="gradient-text">Certifications</span> & Achievements
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-300 mx-auto rounded-full" />
                    <p className="mt-6 text-lg text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
                        Continuous learning and professional development
                    </p>
                </div>

                {/* Certifications Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {CERTIFICATIONS.map((cert, index) => (
                        <div
                            key={cert.id}
                            ref={(el) => (cardsRef.current[index] = el)}
                            className="glass rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-hover"
                        >
                            {/* Icon */}
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-300 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                </svg>
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-2">
                                {cert.title}
                            </h3>

                            <p className="text-primary-600 dark:text-primary-400 font-semibold mb-2">
                                {cert.issuer}
                            </p>

                            <p className="text-dark-600 dark:text-dark-400 mb-4">
                                {cert.description}
                            </p>

                            <div className="flex items-center justify-between">
                                <span className="text-sm text-dark-500 dark:text-dark-500">
                                    {cert.year}
                                </span>
                                {cert.hours && (
                                    <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-semibold">
                                        {cert.hours} hours
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CertificationsSection;
