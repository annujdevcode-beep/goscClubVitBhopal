export interface ProjectItem {
    id: string;
    repoName: string;
    displayName: string;
    status: 'ACTIVE' | 'MAINTAINED' | 'PROD';
    description: string;
    techStack: string[];
    languages: { name: string; percentage: number; color: string }[];
    stars: number;
    forks: number;
    openIssues: number;
    githubLink: string;
    cloneCmd: string;
    activitySparkline: number[];
}

export const featuredProjects: ProjectItem[] = [
    {
        id: 'talk-space',
        repoName: 'gsoc/talk-space',
        displayName: 'Talk Space',
        status: 'ACTIVE',
        description: 'Decentralized peer-to-peer audio/video streaming & matchmaking service with sub-50ms WebRTC connection latency and privacy-first routing.',
        techStack: ['Go', 'Kotlin', 'TypeScript', 'WebRTC', 'Docker'],
        languages: [
            { name: 'Go', percentage: 52, color: '#00ADD8' },
            { name: 'TypeScript', percentage: 31, color: '#3178C6' },
            { name: 'Kotlin', percentage: 17, color: '#A97BFF' }
        ],
        stars: 38,
        forks: 14,
        openIssues: 5,
        githubLink: 'https://github.com/GSOC-Innovators-Club/Talk-Space',
        cloneCmd: 'git clone https://github.com/GSOC-Innovators-Club/Talk-Space.git',
        activitySparkline: [20, 35, 45, 30, 60, 85, 70, 95, 110, 130]
    },
    {
        id: 'gsoc-portal',
        repoName: 'gsoc/official-portal',
        displayName: 'Official Web Ecosystem',
        status: 'ACTIVE',
        description: 'Developer community web portal designed for open-source project showcasing, event registrations, and tenure governance.',
        techStack: ['TypeScript', 'React 19', 'Vite', 'CSS3'],
        languages: [
            { name: 'TypeScript', percentage: 64, color: '#3178C6' },
            { name: 'CSS', percentage: 32, color: '#563d7c' },
            { name: 'HTML', percentage: 4, color: '#e34c26' }
        ],
        stars: 45,
        forks: 19,
        openIssues: 3,
        githubLink: 'https://github.com/GSOC-Innovators-Club/GSoC-Innovators-Club-New-Official-Website',
        cloneCmd: 'git clone https://github.com/GSOC-Innovators-Club/GSoC-Innovators-Club-New-Official-Website.git',
        activitySparkline: [15, 25, 40, 55, 70, 90, 85, 115, 140, 160]
    },
    {
        id: 'opensource-blueprint',
        repoName: 'gsoc/blueprint-handbook',
        displayName: 'GSoC & Open Source Blueprint',
        status: 'PROD',
        description: 'Comprehensive student guide, proposal templates, organization evaluation criteria, and curated issue tracker for GSoC aspirants.',
        techStack: ['Markdown', 'Shell', 'Python', 'Automation'],
        languages: [
            { name: 'Markdown', percentage: 78, color: '#083fa1' },
            { name: 'Python', percentage: 14, color: '#3572A5' },
            { name: 'Shell', percentage: 8, color: '#89e051' }
        ],
        stars: 52,
        forks: 22,
        openIssues: 2,
        githubLink: 'https://github.com/GSOC-Innovators-Club',
        cloneCmd: 'git clone https://github.com/GSOC-Innovators-Club/GSoC-Blueprint.git',
        activitySparkline: [30, 45, 40, 60, 75, 95, 110, 125, 145, 170]
    }
];
