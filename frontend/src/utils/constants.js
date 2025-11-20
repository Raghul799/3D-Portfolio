export const PERSONAL_INFO = {
    name: 'Raghul N S',
    title: 'Full-Stack Web Developer',
    email: 'raghulpravec799@gmail.com',
    phone: '+918190962836',
    location: 'Erode, Tamil Nadu, India',
    linkedin: 'https://www.linkedin.com/in/raghul-n-s-2044b128b/',
    github: 'https://github.com/Raghul799',
};

export const EDUCATION = {
    degree: 'Bachelor of Engineering (B.E.)',
    major: 'Electrical and Electronics Engineering',
    college: 'KSR College of Engineering',
    location: 'Tamil Nadu',
    period: '2023 - 2027 (Expected)',
    gpa: '8.2',
};

export const SKILLS = {
    frontend: [
        { name: 'HTML5', level: 90 },
        { name: 'CSS3', level: 85 },
        { name: 'JavaScript', level: 88 },
        { name: 'React.js', level: 90 },
        { name: 'Vite', level: 85 },
        { name: 'TailwindCSS', level: 92 },
    ],
    backend: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 82 },
    ],
    database: [
        { name: 'Firebase', level: 88 },
        { name: 'Firestore', level: 85 },
    ],
    tools: [
        { name: 'Git', level: 85 },
        { name: 'GitHub', level: 88 },
        { name: 'VS Code', level: 95 },
        { name: 'Netlify', level: 80 },
        { name: 'Vercel', level: 90 },
    ],
};

export const PROJECTS = [
    {
        id: 'savs-tech',
        title: 'SAVS Tech - E-Commerce Website',
        description: 'A full-stack e-commerce platform featuring user authentication, dynamic shopping cart, product browsing, and seamless payment integration.',
        tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Firebase', 'Vite'],
        features: [
            'User authentication with Firebase Auth',
            'Dynamic shopping cart with real-time updates',
            'Product browsing with search and filters',
            'Responsive design for all devices',
            'Deployed on Vercel for optimal performance',
        ],
        image: '/projects/savs-tech.jpg',
        liveUrl: 'https://savs-tech.vercel.app',
        githubUrl: 'https://github.com/Raghul799/savs-tech',
        color: '#0ea5e9',
    },
    {
        id: 'hostel-food',
        title: 'Hostel Food Management System',
        description: 'A comprehensive web application to manage hostel food services with dual attendance tracking and real-time data synchronization.',
        tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Firebase', 'Firestore'],
        features: [
            'Dual attendance system for breakfast and dinner',
            'Real-time data storage and retrieval',
            'Firebase authentication for secure access',
            'Admin dashboard for food management',
            'Student interface for meal tracking',
        ],
        image: '/projects/hostel-food.jpg',
        liveUrl: 'https://hostel-food-system.vercel.app',
        githubUrl: 'https://github.com/Raghul799/hostel-food',
        color: '#38bdf8',
    },
];

export const CERTIFICATIONS = [
    {
        id: 'praskla-bootcamp',
        title: 'PRASKLA Technology Bootcamp / Hackathon',
        issuer: 'PRASKLA Technology',
        year: 2025,
        description: 'Intensive bootcamp covering modern web development technologies and best practices.',
    },
    {
        id: 'millet-awareness',
        title: 'Virtual Millet Awareness Program',
        issuer: 'Asia Books of Record',
        year: 2023,
        description: '277-hour comprehensive program on millet awareness and sustainable agriculture.',
        hours: 277,
    },
];

export const ABOUT_TEXT = {
    intro: "I'm a passionate full-stack web developer currently pursuing B.E. in Electrical and Electronics Engineering at KSR College of Engineering.",
    expertise: "Proficient in modern web technologies including React.js, Node.js, and Firebase, I specialize in building responsive, user-centric web applications.",
    experience: "I've successfully delivered real-world projects including an e-commerce platform (SAVS Tech) and a hostel food management system, demonstrating my ability to create practical solutions.",
    passion: "I'm driven by the challenge of transforming ideas into elegant, functional digital experiences. Always eager to learn and adapt to emerging technologies.",
};

export const SOCIAL_LINKS = [
    {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/raghul-n-s-2044b128b/',
        icon: 'linkedin',
    },
    {
        name: 'GitHub',
        url: 'https://github.com/Raghul799',
        icon: 'github',
    },
    {
        name: 'Email',
        url: 'mailto:raghulpravec799@gmail.com',
        icon: 'email',
    },
];

export const NAVIGATION = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
];
