import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook for scroll-based animations
 */
export const useScrollAnimation = (options = {}) => {
    const elementRef = useRef(null);
    const {
        start = 'top 80%',
        end = 'bottom 20%',
        scrub = false,
        markers = false,
        animation = 'fadeInUp',
    } = options;

    useEffect(() => {
        if (!elementRef.current) return;

        let animationProps = {};

        switch (animation) {
            case 'fadeInUp':
                animationProps = {
                    opacity: 0,
                    y: 60,
                };
                break;
            case 'fadeInLeft':
                animationProps = {
                    opacity: 0,
                    x: -60,
                };
                break;
            case 'fadeInRight':
                animationProps = {
                    opacity: 0,
                    x: 60,
                };
                break;
            case 'scaleIn':
                animationProps = {
                    opacity: 0,
                    scale: 0.8,
                };
                break;
            default:
                animationProps = {
                    opacity: 0,
                    y: 60,
                };
        }

        const ctx = gsap.context(() => {
            gsap.fromTo(
                elementRef.current,
                animationProps,
                {
                    opacity: 1,
                    y: 0,
                    x: 0,
                    scale: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: elementRef.current,
                        start,
                        end,
                        scrub,
                        markers,
                    },
                }
            );
        });

        return () => ctx.revert();
    }, [start, end, scrub, markers, animation]);

    return elementRef;
};

export default useScrollAnimation;
