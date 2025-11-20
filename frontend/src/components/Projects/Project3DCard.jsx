import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const Project3DCard = ({ project, delay = 0 }) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const cardRef = useRef(null);
    const frontRef = useRef(null);
    const backRef = useRef(null);

    useEffect(() => {
        // Entrance animation
        gsap.fromTo(
            cardRef.current,
            {
                opacity: 0,
                y: 50,
                rotateY: -30,
            },
            {
                opacity: 1,
                y: 0,
                rotateY: 0,
                duration: 0.8,
                delay,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: cardRef.current,
                    start: 'top 80%',
                },
            }
        );
    }, [delay]);

    useEffect(() => {
        // Flip animation
        if (isFlipped) {
            gsap.to(frontRef.current, {
                rotateY: 180,
                duration: 0.6,
                ease: 'power2.inOut',
            });
            gsap.to(backRef.current, {
                rotateY: 0,
                duration: 0.6,
                ease: 'power2.inOut',
            });
        } else {
            gsap.to(frontRef.current, {
                rotateY: 0,
                duration: 0.6,
                ease: 'power2.inOut',
            });
            gsap.to(backRef.current, {
                rotateY: -180,
                duration: 0.6,
                ease: 'power2.inOut',
            });
        }
    }, [isFlipped]);

    return (
        <div
            ref={cardRef}
            className="relative h-[500px] cursor-pointer perspective-1000"
            onClick={() => setIsFlipped(!isFlipped)}
            style={{ perspective: '1000px' }}
        >
            {/* Front Side */}
            <div
                ref={frontRef}
                className="absolute inset-0 backface-hidden"
                style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(0deg)',
                }}
            >
                <div className="h-full glass rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
                    {/* Project Image/Gradient */}
                    <div
                        className="h-48 bg-gradient-to-br relative overflow-hidden"
                        style={{
                            background: `linear-gradient(135deg, ${project.color}20, ${project.color}40)`,
                        }}
                    >
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div
                                className="w-32 h-32 rounded-full opacity-50 blur-2xl"
                                style={{ backgroundColor: project.color }}
                            />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <svg className="w-20 h-20 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                        <h3 className="text-2xl font-bold text-dark-900 dark:text-white">
                            {project.title}
                        </h3>

                        <p className="text-dark-600 dark:text-dark-400 line-clamp-3">
                            {project.description}
                        </p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2">
                            {project.tech.slice(0, 4).map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1 text-sm bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Click to flip hint */}
                        <div className="pt-4 flex items-center justify-center text-sm text-dark-500 dark:text-dark-500">
                            <svg className="w-4 h-4 mr-2 animate-spin-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Click to see more
                        </div>
                    </div>
                </div>
            </div>

            {/* Back Side */}
            <div
                ref={backRef}
                className="absolute inset-0 backface-hidden"
                style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(-180deg)',
                }}
            >
                <div
                    className="h-full rounded-2xl overflow-hidden shadow-xl p-6 flex flex-col justify-between"
                    style={{
                        background: `linear-gradient(135deg, ${project.color}15, ${project.color}30)`,
                    }}
                >
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-dark-900 dark:text-white">
                            Features
                        </h3>

                        <ul className="space-y-2">
                            {project.features.map((feature, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-2 text-dark-700 dark:text-dark-300"
                                >
                                    <svg className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 btn-primary text-center cursor-hover"
                        >
                            Live Demo
                        </a>
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 btn-secondary text-center cursor-hover"
                        >
                            GitHub
                        </a>
                    </div>

                    {/* Click to flip back hint */}
                    <div className="pt-4 flex items-center justify-center text-sm text-dark-500 dark:text-dark-500">
                        <svg className="w-4 h-4 mr-2 animate-spin-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Click to flip back
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Project3DCard;
