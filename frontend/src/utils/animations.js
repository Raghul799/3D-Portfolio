import gsap from 'gsap';

/**
 * Fade in animation with upward motion
 */
export const fadeInUp = (element, delay = 0, duration = 0.8) => {
    return gsap.fromTo(
        element,
        {
            opacity: 0,
            y: 60,
        },
        {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: 'power3.out',
        }
    );
};

/**
 * Stagger animation for multiple elements
 */
export const staggerFadeIn = (elements, staggerDelay = 0.1) => {
    return gsap.fromTo(
        elements,
        {
            opacity: 0,
            y: 40,
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: staggerDelay,
            ease: 'power2.out',
        }
    );
};

/**
 * Scale animation
 */
export const scaleIn = (element, delay = 0) => {
    return gsap.fromTo(
        element,
        {
            scale: 0,
            opacity: 0,
        },
        {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            delay,
            ease: 'back.out(1.7)',
        }
    );
};

/**
 * Parallax scroll effect
 */
export const parallaxScroll = (element, speed = 0.5) => {
    return gsap.to(element, {
        y: () => window.innerHeight * speed,
        ease: 'none',
        scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
        },
    });
};

/**
 * 3D card flip animation
 */
export const flipCard = (element, isFlipped) => {
    return gsap.to(element, {
        rotateY: isFlipped ? 180 : 0,
        duration: 0.6,
        ease: 'power2.inOut',
    });
};

/**
 * Text reveal animation
 */
export const revealText = (element, delay = 0) => {
    return gsap.fromTo(
        element,
        {
            opacity: 0,
            x: -50,
        },
        {
            opacity: 1,
            x: 0,
            duration: 0.8,
            delay,
            ease: 'power3.out',
        }
    );
};

/**
 * Smooth scroll to section
 */
export const scrollToSection = (target) => {
    return gsap.to(window, {
        duration: 1,
        scrollTo: {
            y: target,
            offsetY: 80,
        },
        ease: 'power3.inOut',
    });
};

/**
 * Loading counter animation
 */
export const animateCounter = (element, endValue, duration = 2) => {
    const obj = { value: 0 };
    return gsap.to(obj, {
        value: endValue,
        duration,
        ease: 'power1.inOut',
        onUpdate: () => {
            element.textContent = Math.round(obj.value);
        },
    });
};

/**
 * Rotate animation
 */
export const rotate = (element, duration = 2) => {
    return gsap.to(element, {
        rotation: 360,
        duration,
        ease: 'none',
        repeat: -1,
    });
};

/**
 * Pulse animation
 */
export const pulse = (element) => {
    return gsap.to(element, {
        scale: 1.1,
        duration: 0.5,
        yoyo: true,
        repeat: -1,
        ease: 'power1.inOut',
    });
};

/**
 * Page transition animation
 */
export const pageTransition = () => {
    const tl = gsap.timeline();

    tl.to('.page-transition', {
        scaleY: 1,
        duration: 0.5,
        ease: 'power3.inOut',
        transformOrigin: 'bottom',
    })
        .to('.page-transition', {
            scaleY: 0,
            duration: 0.5,
            ease: 'power3.inOut',
            transformOrigin: 'top',
        });

    return tl;
};

/**
 * Skill bar animation
 */
export const animateSkillBar = (element, percentage, delay = 0) => {
    return gsap.fromTo(
        element,
        {
            width: '0%',
        },
        {
            width: `${percentage}%`,
            duration: 1.5,
            delay,
            ease: 'power2.out',
        }
    );
};
