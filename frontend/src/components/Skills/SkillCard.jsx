import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SkillCard = ({ name, level, delay = 0 }) => {
    const cardRef = useRef(null);
    const barRef = useRef(null);
    const percentRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Card entrance animation
            gsap.fromTo(
                cardRef.current,
                {
                    opacity: 0,
                    y: 30,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    delay,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: 'top 85%',
                    },
                }
            );

            // Progress bar animation
            gsap.fromTo(
                barRef.current,
                {
                    width: '0%',
                },
                {
                    width: `${level}%`,
                    duration: 1.5,
                    delay: delay + 0.3,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: 'top 85%',
                    },
                }
            );

            // Percentage counter animation
            gsap.fromTo(
                percentRef.current,
                {
                    textContent: 0,
                },
                {
                    textContent: level,
                    duration: 1.5,
                    delay: delay + 0.3,
                    snap: { textContent: 1 },
                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: 'top 85%',
                    },
                }
            );
        });

        return () => ctx.revert();
    }, [level, delay]);

    return (
        <div ref={cardRef} className="space-y-2">
            <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-dark-800 dark:text-dark-200">
                    {name}
                </span>
                <span className="text-sm font-bold text-primary-500">
                    <span ref={percentRef}>0</span>%
                </span>
            </div>
            <div className="h-3 bg-dark-200 dark:bg-dark-800 rounded-full overflow-hidden">
                <div
                    ref={barRef}
                    className="h-full bg-gradient-to-r from-primary-500 to-primary-300 rounded-full relative"
                    style={{ width: '0%' }}
                >
                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
            </div>
        </div>
    );
};

export default SkillCard;
