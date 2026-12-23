import React from 'react';
import './OpenSourceEvents.css';

interface ProgramData {
    name: string;
    organization: string;
    description: string;
    deadline: string;
    duration: string;
    stipend: string;
    tags: string[];
    link: string;
}

const programs: ProgramData[] = [
    {
        name: 'Google Summer of Code (GSoC)',
        organization: 'Google Open Source',
        description: 'Global, premier program bringing new contributors into open source software development. Work with top foundations like Linux Foundation, Apache, CNCF, Mozilla, and Python Software Foundation with direct 1-on-1 mentorship.',
        deadline: 'April 2026',
        duration: '12 - 22 Weeks (May - August)',
        stipend: 'Competitive Global Stipend ($1,500 - $3,000+)',
        tags: ['GSoC 2026', 'Mentored', 'Stipend', 'Global'],
        link: 'https://summerofcode.withgoogle.com/'
    },
    {
        name: 'LFX Mentorship Program',
        organization: 'The Linux Foundation',
        description: 'Intensive internship designed for open-source contributors to work on core Linux Foundation and Cloud Native Computing Foundation (CNCF) infrastructure, eBPF, Kubernetes, and Hyperledger.',
        deadline: 'Rolling (Spring, Summer, Fall terms)',
        duration: '12 Weeks (Full/Part-Time)',
        stipend: 'Competitive Term Stipend',
        tags: ['Linux Foundation', 'Cloud Native', 'Systems'],
        link: 'https://lfx.linuxfoundation.org/tools/mentorship/'
    },
    {
        name: 'MLH Fellowship',
        organization: 'Major League Hacking & GitHub',
        description: 'A 12-week internship alternative where students contribute to real open-source projects used by millions under professional mentors. Gain practical skills in software engineering & CI/CD.',
        deadline: 'Batch Open Year-Round',
        duration: '12 Weeks (Sprint & Semester cohorts)',
        stipend: 'Educational Grant Support',
        tags: ['MLH', 'GitHub', 'Fellowship', 'Production'],
        link: 'https://fellowship.mlh.io/'
    },
    {
        name: 'Nexus Spring of Code (NSoC)',
        organization: 'Nexus Community',
        description: 'A month-long open-source sprint by Nexus that helps beginner and intermediate developers make their first meaningful open-source pull requests under structured guidance.',
        deadline: 'March 30, 2026',
        duration: 'April 1 - April 30',
        stipend: 'Certificates & Community Swag',
        tags: ['Beginner-Friendly', 'Sprint', 'Mentorship'],
        link: 'https://www.nsoc.in/'
    },
    {
        name: 'Social Summer of Code (SSoC)',
        organization: 'Social Open Source',
        description: 'Multi-month initiative pairing student contributors with open-source repositories to build portfolios, solve real community issues, and learn modern software stacks.',
        deadline: 'May 1, 2026',
        duration: 'June - August',
        stipend: 'Community Prizes & Merch',
        tags: ['Web Dev', 'Mobile', 'Open Source'],
        link: 'https://www.socialsummerofcode.com/'
    }
];

export const OpenSourceEvents: React.FC = () => {
    return (
        <div className="dev-oss-container">
            {/* Header */}
            <div className="dev-oss-header" data-reveal>
                <div className="dev-page-badge">
                    <span className="dev-badge-dot" />
                    <span>GLOBAL MENTORSHIP &amp; COHORTS</span>
                </div>

                <h1 className="dev-oss-title">
                    Open Source <span className="highlight">Programs &amp; Fellowships</span>
                </h1>

                <p className="dev-oss-sub">
                    Curated roadmap of premier global open-source programs, application deadlines, and structured mentorship opportunities recommended by GSoC Mera Club.
                </p>
            </div>

            {/* Programs List */}
            <div className="dev-oss-list">
                {programs.map((program) => (
                    <article key={program.name} className="dev-oss-card" data-reveal>
                        <div className="dev-oss-card-header">
                            <div className="dev-oss-title-group">
                                <span className="dev-oss-org">{program.organization}</span>
                                <h2 className="dev-oss-name">{program.name}</h2>
                            </div>

                            <a
                                href={program.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dev-oss-apply-btn"
                            >
                                <span>Official Program Portal</span>
                                <span>↗</span>
                            </a>
                        </div>

                        <p className="dev-oss-desc">{program.description}</p>

                        <div className="dev-oss-meta-grid">
                            <div className="dev-oss-meta-cell">
                                <span className="dev-oss-meta-label">Application Window:</span>
                                <span className="dev-oss-meta-val">{program.deadline}</span>
                            </div>
                            <div className="dev-oss-meta-cell">
                                <span className="dev-oss-meta-label">Program Duration:</span>
                                <span className="dev-oss-meta-val">{program.duration}</span>
                            </div>
                            <div className="dev-oss-meta-cell">
                                <span className="dev-oss-meta-label">Compensation / Reward:</span>
                                <span className="dev-oss-meta-val">{program.stipend}</span>
                            </div>
                        </div>

                        <div className="dev-oss-tags">
                            {program.tags.map((tag) => (
                                <span key={tag} className="dev-oss-tag">#{tag}</span>
                            ))}
                        </div>
                    </article>
                ))}
            </div>

            {/* Proposal Help Callout */}
            <div className="dev-proposal-callout" data-reveal>
                <div className="dev-proposal-text">
                    <span className="dev-proposal-tag">// PEER REVIEW WORKSHOP</span>
                    <h3 className="dev-proposal-title">Need your GSoC Proposal Reviewed?</h3>
                    <p className="dev-proposal-desc">
                        Our club provides one-on-one proposal review, organization vetting, and commit history audits for students preparing for Google Summer of Code and LFX Mentorship.
                    </p>
                </div>

                <a
                    href="https://discord.gg/dJAqk6xCZ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dev-proposal-btn"
                >
                    <span>Request Proposal Review</span>
                    <span>→</span>
                </a>
            </div>
        </div>
    );
};

export default OpenSourceEvents;