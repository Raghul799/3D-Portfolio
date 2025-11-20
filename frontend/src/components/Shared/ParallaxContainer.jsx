import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParallaxContainer = ({ children, speed = 0.5, className = '' }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        const element = containerRef.current;
        if (!element) return;

        const ctx = gsap.context(() => {
            gsap.to(element, {
                y: () => window.innerHeight * speed,
                ease: 'none',
                scrollTrigger: {
                    trigger: element,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        });

        return () => ctx.revert();
    }, [speed]);

    return (
        <div ref={containerRef} className={`parallax-layer ${className}`}>
            {children}
        </div>
    );
};

export default ParallaxContainer;
