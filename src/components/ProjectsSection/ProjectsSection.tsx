import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredProjects, type ProjectItem } from '../../data/projectsData';
import './ProjectsSection.css';

export const SparklineMini: React.FC<{ data: number[] }> = ({ data }) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const width = 80;
    const height = 22;

    const points = data.map((val, idx) => {
        const x = (idx / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * (height - 4) - 2;
        return `${x},${y}`;
    }).join(' ');

    return (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="dev-sparkline-svg">
            <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
            />
        </svg>
    );
};

export const ProjectDevCard: React.FC<{ project: ProjectItem }> = ({ project }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigator.clipboard.writeText(project.cloneCmd);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="dev-project-card" data-reveal>
            {/* Header: Repo Icon + Name + Status */}
            <div className="dev-proj-header">
                <div className="dev-proj-title-box">
                    <svg className="dev-repo-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                    <div className="dev-proj-naming">
                        <span className="dev-repo-slug">{project.repoName}</span>
                        <h3 className="dev-proj-name">{project.displayName}</h3>
                    </div>
                </div>

                <div className="dev-proj-status">
                    <span className="dev-proj-status-dot" />
                    <span>{project.status}</span>
                </div>
            </div>

            {/* Description */}
            <p className="dev-proj-desc">{project.description}</p>

            {/* Language Breakdown Bar */}
            <div className="dev-lang-bar-container">
                <div className="dev-lang-bar">
                    {project.languages.map((l) => (
                        <div
                            key={l.name}
                            className="dev-lang-seg"
                            style={{ width: `${l.percentage}%`, backgroundColor: l.color }}
                            title={`${l.name} ${l.percentage}%`}
                        />
                    ))}
                </div>
                <div className="dev-lang-legend">
                    {project.languages.map((l) => (
                        <span key={l.name} className="dev-lang-tag-item">
                            <span className="dev-lang-dot" style={{ backgroundColor: l.color }} />
                            <span>{l.name}</span>
                            <span className="dev-lang-perc">{l.percentage}%</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="dev-proj-tech-row">
                {project.techStack.map((tech) => (
                    <span key={tech} className="dev-tech-pill">{tech}</span>
                ))}
            </div>

            {/* Terminal Clone Command Box */}
            <div className="dev-clone-box">
                <span className="dev-clone-prompt">$</span>
                <span className="dev-clone-cmd">{project.cloneCmd}</span>
                <button
                    className="dev-clone-copy-btn"
                    onClick={handleCopy}
                    title="Copy clone command"
                    aria-label="Copy clone command"
                >
                    {copied ? '✓ Copied' : 'Copy'}
                </button>
            </div>

            {/* Footer Row: Stars, Forks, Issues, and Repo Link */}
            <div className="dev-proj-footer">
                <div className="dev-proj-telemetry">
                    <span className="dev-telemetry-item" title="Stars">
                        ⭐ {project.stars}
                    </span>
                    <span className="dev-telemetry-item" title="Forks">
                        🍴 {project.forks}
                    </span>
                    <span className="dev-telemetry-item" title="Open Issues">
                        🐛 {project.openIssues} issues
                    </span>
                    <div className="dev-telemetry-sparkline" title="Commit Activity">
                        <SparklineMini data={project.activitySparkline} />
                    </div>
                </div>

                <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dev-proj-link"
                >
                    <span>View Repository</span>
                    <span className="dev-link-arrow">→</span>
                </a>
            </div>
        </div>
    );
};

export function ProjectsSection() {
    return (
        <section className="dev-projects-section" id="projects-section">
            <div className="dev-projects-container">
                <div className="dev-projects-header" data-reveal>
                    <div>
                        <span className="dev-projects-eyebrow">// OPEN SOURCE REPOSITORIES</span>
                        <h2 className="dev-projects-title">
                            Featured <span className="highlight">Projects</span>
                        </h2>
                        <p className="dev-projects-sub">
                            Production-grade repositories architected, maintained, and actively shipped by our student engineering community.
                        </p>
                    </div>

                    <Link to="/projects" className="dev-all-projects-link">
                        <span>View All Repositories</span>
                        <span>→</span>
                    </Link>
                </div>

                <div className="dev-projects-grid">
                    {featuredProjects.map((p) => (
                        <ProjectDevCard key={p.id} project={p} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ProjectsSection;
