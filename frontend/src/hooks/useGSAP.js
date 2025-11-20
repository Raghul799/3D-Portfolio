import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook for GSAP animations with automatic cleanup
 */
export const useGSAP = (animationCallback, dependencies = []) => {
    const contextRef = useRef();

    useEffect(() => {
        // Create GSAP context for automatic cleanup
        contextRef.current = gsap.context(() => {
            animationCallback();
        });

        return () => {
            // Clean up all animations in this context
            contextRef.current?.revert();
        };
    }, dependencies);

    return contextRef;
};

export default useGSAP;
