import './AimSection.css';

interface Pillar {
    id: string;
    index: string;
    title: string;
    category: string;
    description: string;
    tags: string[];
}

const pillars: Pillar[] = [
    {
        id: 'open-source',
        index: '01',
        title: 'Open Source Contribution',
        category: 'FOUNDATION',
        description: 'We prioritize building in public. Developers learn Git branching workflows, write conventional commits, and contribute directly to real-world open-source codebases.',
        tags: ['git workflow', 'peer reviews', 'public repos']
    },
    {
        id: 'gsoc-prep',
        index: '02',
        title: 'GSoC & Fellowship Mentorship',
        category: 'ACCELERATION',
        description: 'Structured guidance for Google Summer of Code, LFX Mentorship, and MLH Fellowship — from identifying high-fit organizations to drafting winning technical proposals.',
        tags: ['GSoC proposals', 'org selection', 'mentor syncs']
    },
    {
        id: 'systems-building',
        index: '03',
        title: 'Production Systems & Tooling',
        category: 'ENGINEERING',
        description: 'Building beyond classroom exercises. We architect distributed services, peer-to-peer streaming apps, CLI utilities, and production web applications.',
        tags: ['distributed systems', 'WebRTC', 'Go & TypeScript']
    },
    {
        id: 'peer-review',
        index: '04',
        title: 'Collaborative Code Review',
        category: 'CULTURE',
        description: 'Every pull request goes through rigorous peer inspection. Senior student engineers provide constructive line-by-line feedback on design patterns, safety, and performance.',
        tags: ['pull requests', 'code standards', 'CI/CD']
    }
];

export function AimSection() {
    return (
        <section className="dev-mission-section" id="about-mission">
            <div className="dev-mission-container">
                {/* Section Eyebrow */}
                <div className="dev-mission-header" data-reveal>
                    <span className="dev-mission-eyebrow">// PHILOSOPHY &amp; MISSION</span>
                    <h2 className="dev-mission-title">
                        Built around <span className="highlight">contribution.</span>
                    </h2>
                    <p className="dev-mission-intro">
                        We are not a traditional campus club with passive lectures. We operate like an open-source engineering organization where developers hone their craft by writing real code.
                    </p>
                </div>

                {/* Two-Column Engineering Narrative */}
                <div className="dev-mission-grid">
                    {/* Left Column: Core Manifesto */}
                    <div className="dev-manifesto-col" data-reveal>
                        <div className="dev-manifesto-card">
                            <div className="dev-manifesto-badge">
                                <span className="dev-manifesto-dot" />
                                <span>THE CORE DIRECTIVE</span>
                            </div>

                            <h3 className="dev-manifesto-quote">
                                &ldquo;Real engineering skills are not built in isolation. They are forged by reading production source code, debating architecture in pull requests, and shipping software people rely on.&rdquo;
                            </h3>

                            <p className="dev-manifesto-text">
                                At VIT Bhopal, GSoC Mera Club brings together aspiring systems engineers, frontend architects, and open-source advocates. We bridge the gap between academic theory and high-impact global software development.
                            </p>

                            <div className="dev-manifesto-checklist">
                                <div className="dev-check-item">
                                    <span className="dev-check-mark">✔</span>
                                    <span>Zero superficial exercises — 100% real repository commits</span>
                                </div>
                                <div className="dev-check-item">
                                    <span className="dev-check-mark">✔</span>
                                    <span>Direct mentorship from past GSoC scholars and alumni</span>
                                </div>
                                <div className="dev-check-item">
                                    <span className="dev-check-mark">✔</span>
                                    <span>Structured preparation for global fellowships and internships</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: 4 Pillar Cards */}
                    <div className="dev-pillars-col" data-reveal>
                        <div className="dev-pillars-list">
                            {pillars.map((pillar) => (
                                <article key={pillar.id} className="dev-pillar-card">
                                    <div className="dev-pillar-top">
                                        <div className="dev-pillar-meta">
                                            <span className="dev-pillar-idx">[{pillar.index}]</span>
                                            <span className="dev-pillar-cat">{pillar.category}</span>
                                        </div>
                                        <h3 className="dev-pillar-title">{pillar.title}</h3>
                                    </div>

                                    <p className="dev-pillar-desc">{pillar.description}</p>

                                    <div className="dev-pillar-tags">
                                        {pillar.tags.map((tag) => (
                                            <span key={tag} className="dev-pillar-tag">#{tag}</span>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AimSection;