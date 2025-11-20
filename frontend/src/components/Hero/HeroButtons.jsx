const HeroButtons = () => {
    const handleDownloadResume = () => {
        // Create a link and trigger download
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Raghul_NS_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const scrollToSection = (sectionId) => {
        const element = document.querySelector(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <button
                onClick={() => scrollToSection('#contact')}
                className="btn-primary cursor-hover group relative overflow-hidden"
            >
                <span className="relative z-10">Hire Me</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </button>

            <button
                onClick={() => scrollToSection('#projects')}
                className="btn-secondary cursor-hover"
            >
                View Projects
            </button>

            <button
                onClick={handleDownloadResume}
                className="px-8 py-3 border-2 border-dark-400 dark:border-dark-600 text-dark-700 dark:text-dark-300 rounded-full font-semibold hover:border-primary-500 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-300 hover:scale-105 cursor-hover flex items-center gap-2"
            >
                <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                </svg>
                Download Resume
            </button>
        </div>
    );
};

export default HeroButtons;
