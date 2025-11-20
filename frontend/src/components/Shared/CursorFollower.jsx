import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CursorFollower = () => {
    const dotRef = useRef(null);
    const outlineRef = useRef(null);
    const mousePos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        // Don't show custom cursor on mobile/touch devices
        if ('ontouchstart' in window) {
            return;
        }

        const dot = dotRef.current;
        const outline = outlineRef.current;

        // Mouse move handler
        const handleMouseMove = (e) => {
            mousePos.current = { x: e.clientX, y: e.clientY };

            // Animate dot (faster, follows directly)
            gsap.to(dot, {
                x: e.clientX - 4,
                y: e.clientY - 4,
                duration: 0.1,
                ease: 'power2.out',
            });

            // Animate outline (slower, creates trailing effect)
            gsap.to(outline, {
                x: e.clientX - 16,
                y: e.clientY - 16,
                duration: 0.3,
                ease: 'power2.out',
            });
        };

        // Mouse enter handler for interactive elements
        const handleMouseEnter = () => {
            gsap.to(outline, {
                width: 48,
                height: 48,
                x: mousePos.current.x - 24,
                y: mousePos.current.y - 24,
                duration: 0.3,
                ease: 'power2.out',
            });

            gsap.to(dot, {
                scale: 0,
                duration: 0.3,
            });
        };

        // Mouse leave handler for interactive elements
        const handleMouseLeave = () => {
            gsap.to(outline, {
                width: 32,
                height: 32,
                x: mousePos.current.x - 16,
                y: mousePos.current.y - 16,
                duration: 0.3,
                ease: 'power2.out',
            });

            gsap.to(dot, {
                scale: 1,
                duration: 0.3,
            });
        };

        // Add event listeners
        window.addEventListener('mousemove', handleMouseMove);

        // Add hover effects to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .cursor-hover');
        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        // Cleanup
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            interactiveElements.forEach((el) => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, []);

    // Don't render on mobile
    if ('ontouchstart' in window) {
        return null;
    }

    return (
        <>
            <div ref={dotRef} className="cursor-dot" />
            <div ref={outlineRef} className="cursor-outline" />
        </>
    );
};

export default CursorFollower;
