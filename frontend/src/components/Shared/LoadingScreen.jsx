import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { animateCounter } from '../../utils/animations';

const LoadingScreen = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const loadingRef = useRef(null);
    const counterRef = useRef(null);
    const barRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                // Fade out loading screen
                gsap.to(loadingRef.current, {
                    opacity: 0,
                    duration: 0.5,
                    onComplete: () => {
                        if (onComplete) onComplete();
                    },
                });
            },
        });

        // Animate progress bar
        tl.to(barRef.current, {
            width: '100%',
            duration: 2.5,
            ease: 'power2.inOut',
            onUpdate: function () {
                const progress = Math.round(this.progress() * 100);
                setProgress(progress);
                if (counterRef.current) {
                    counterRef.current.textContent = progress;
                }
            },
        });

        return () => tl.kill();
    }, [onComplete]);

    return (
        <div
            ref={loadingRef}
            className="loading-screen fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-dark-950"
        >
            <div className="text-center">
                {/* Logo/Name */}
                <h1 className="text-6xl md:text-8xl font-display font-bold gradient-text mb-8">
                    NS
                </h1>

                {/* Progress Counter */}
                <div className="mb-8">
                    <span
                        ref={counterRef}
                        className="text-5xl md:text-6xl font-bold text-primary-400"
                    >
                        0
                    </span>
                    <span className="text-3xl md:text-4xl text-primary-400">%</span>
                </div>

                {/* Progress Bar */}
                <div className="w-64 md:w-96 h-1 bg-dark-800 rounded-full overflow-hidden">
                    <div
                        ref={barRef}
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-300 rounded-full"
                        style={{ width: '0%' }}
                    />
                </div>

                {/* Loading Text */}
                <p className="mt-6 text-dark-400 text-sm tracking-widest uppercase">
                    Loading Experience...
                </p>
            </div>

            {/* Animated Circles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>
        </div>
    );
};

export default LoadingScreen;
