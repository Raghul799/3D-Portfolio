import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const PageTransition = ({ children }) => {
    const transitionRef = useRef(null);

    useEffect(() => {
        // Entry animation
        const tl = gsap.timeline();

        tl.fromTo(
            transitionRef.current,
            {
                scaleY: 1,
                transformOrigin: 'top',
            },
            {
                scaleY: 0,
                duration: 0.6,
                ease: 'power3.inOut',
            }
        );

        return () => tl.kill();
    }, []);

    return (
        <>
            <div
                ref={transitionRef}
                className="page-transition fixed inset-0 bg-primary-500 z-[9999] pointer-events-none"
                style={{ scaleY: 0 }}
            />
            {children}
        </>
    );
};

export default PageTransition;
