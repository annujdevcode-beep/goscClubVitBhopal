import { AimSection } from '../components/AimSection/AimSection';
import { FacultySection } from '../components/FacultySection/FacultySection';
import { CommunitySection } from '../components/CommunitySection/CommunitySection';
import './AboutPage.css';

interface StatMetric {
    val: string;
    label: string;
    detail: string;
}

const metrics: StatMetric[] = [
    { val: '100+', label: 'Active Contributors', detail: 'Developers across cohorts building in public' },
    { val: '04', label: 'Flagship Hackathons', detail: 'National scale sprints & proposal bootcamps' },
    { val: '05+', label: 'Production Repositories', detail: 'Open-source codebases with active PRs' },
];

export function AboutPage() {
    return (
        <main className="dev-about-page">
            <div className="dev-about-container">
                {/* Header */}
                <div className="dev-about-header" data-reveal>
                    <div className="dev-page-badge">
                        <span className="dev-badge-dot" />
                        <span>ENGINEERING MANIFESTO</span>
                    </div>

                    <h1 className="dev-page-title">
                        A Community Forged by <span className="highlight">Open-Source Code</span>
                    </h1>

                    <p className="dev-page-sub">
                        Founded at VIT Bhopal, GSoC Mera Club exists to cultivate exceptional software engineers who don&apos;t just practice syntax—they contribute to global distributed software, crack Google Summer of Code, and ship production repositories.
                    </p>
                </div>

                {/* Metrics Grid */}
                <div className="dev-about-metrics-grid" data-reveal>
                    {metrics.map((m) => (
                        <div key={m.label} className="dev-about-metric-card">
                            <span className="dev-about-metric-val">{m.val}</span>
                            <span className="dev-about-metric-label">{m.label}</span>
                            <span className="dev-about-metric-detail">{m.detail}</span>
                        </div>
                    ))}
                </div>

                {/* Engineering Philosophy Dossier */}
                <div className="dev-about-dossier" data-reveal>
                    <div className="dev-dossier-left">
                        <span className="dev-dossier-tag">// OPERATIONAL PHILOSOPHY</span>
                        <h2 className="dev-dossier-heading">The Standard of Production Contribution</h2>
                    </div>

                    <div className="dev-dossier-right">
                        <p>
                            Traditional computer science education often isolates students in synthetic sandboxes. We believe the fastest path to technical excellence is contributing to production open-source systems.
                        </p>
                        <p>
                            From learning how Git really works under the hood to navigating massive monorepos, writing RFC proposals, and surviving strict peer reviews, our community simulates the engineering workflow of top-tier software teams.
                        </p>
                    </div>
                </div>
            </div>

            {/* Reusable Core Sections */}
            <AimSection />
            <FacultySection />
            <CommunitySection />
        </main>
    );
}

export default AboutPage;