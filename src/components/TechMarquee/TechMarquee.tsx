import React from 'react';
import './TechMarquee.css';

interface TechItem {
    name: string;
    category: string;
    symbol: string;
}

const techItems: TechItem[] = [
    { name: 'TypeScript', category: 'Language', symbol: 'TS' },
    { name: 'React 19', category: 'Framework', symbol: '⚛' },
    { name: 'Go (Golang)', category: 'Systems', symbol: 'GO' },
    { name: 'Kotlin', category: 'Mobile & P2P', symbol: 'KT' },
    { name: 'Python', category: 'Scripting & AI', symbol: 'PY' },
    { name: 'WebRTC', category: 'Streaming', symbol: 'RTC' },
    { name: 'Docker', category: 'Containers', symbol: 'DK' },
    { name: 'Git & GitHub', category: 'VCS & CI/CD', symbol: 'GH' },
    { name: 'Linux / POSIX', category: 'Environment', symbol: 'LN' },
    { name: 'Bash & Shell', category: 'Automation', symbol: 'SH' },
];

export const TechMarquee: React.FC = () => {
    return (
        <section className="dev-tech-section">
            <div className="dev-tech-container">
                <div className="dev-tech-header">
                    <span className="dev-tech-eyebrow">// TECH STACK &amp; ECOSYSTEM</span>
                    <span className="dev-tech-subtitle">Production technologies and tools used across our repositories</span>
                </div>

                <div className="dev-tech-grid">
                    {techItems.map((item) => (
                        <div key={item.name} className="dev-tech-chip">
                            <span className="dev-tech-symbol">{item.symbol}</span>
                            <div className="dev-tech-info">
                                <span className="dev-tech-name">{item.name}</span>
                                <span className="dev-tech-cat">{item.category}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechMarquee;
