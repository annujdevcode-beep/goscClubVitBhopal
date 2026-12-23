import { useNavigate, Link } from 'react-router-dom';
import eventsData from '../../data/events.json';
import './EventsSection.css';

interface EventData {
    id: string;
    name: string;
    category?: string;
    status?: string;
    date: string;
    venue: string;
    time?: string;
    description: string;
    highlights?: string[];
    posterUrl?: string;
    socialLink?: string;
    registerLink?: string;
}

const pastEvents = eventsData.pastEvents as EventData[];
const featuredEvents = pastEvents.slice(0, 3);

export function EventsSection() {
    const navigate = useNavigate();

    return (
        <section className="dev-events-section" id="events-section">
            <div className="dev-events-container">
                {/* Header */}
                <div className="dev-events-header" data-reveal>
                    <div>
                        <span className="dev-events-eyebrow">// TIMELINE &amp; HACKATHONS</span>
                        <h2 className="dev-events-title">
                            Developer <span className="highlight">Events</span>
                        </h2>
                        <p className="dev-events-sub">
                            High-energy hackathons, open-source sprints, and technical masterclasses conducted at VIT Bhopal.
                        </p>
                    </div>

                    <Link to="/events" className="dev-all-events-link">
                        <span>View Full Schedule &amp; Archive</span>
                        <span>→</span>
                    </Link>
                </div>

                {/* Developer Timeline List */}
                <div className="dev-timeline">
                    {featuredEvents.map((ev) => (
                        <article key={ev.id} className="dev-timeline-item" data-reveal>
                            {/* Left Date / Type Column */}
                            <div className="dev-timeline-meta">
                                <span className="dev-event-type-badge">
                                    {ev.category?.split('&')[0]?.trim() || 'EVENT'}
                                </span>
                                <time className="dev-event-date">{ev.date}</time>
                                <span className="dev-event-venue">{ev.venue}</span>
                            </div>

                            {/* Center Line Marker */}
                            <div className="dev-timeline-marker">
                                <div className="dev-marker-dot" />
                                <div className="dev-marker-line" />
                            </div>

                            {/* Right Content Card */}
                            <div className="dev-event-card">
                                <div className="dev-event-header-row">
                                    <h3 className="dev-event-title">{ev.name}</h3>
                                    <span className="dev-event-status-pill">
                                        <span className="dev-status-indicator-dot" />
                                        {ev.status || 'Completed'}
                                    </span>
                                </div>

                                <p className="dev-event-description">{ev.description}</p>

                                {ev.highlights && ev.highlights.length > 0 && (
                                    <div className="dev-event-highlights">
                                        <span className="dev-highlights-label">Key Outcomes:</span>
                                        <ul className="dev-highlights-list">
                                            {ev.highlights.map((item, hIdx) => (
                                                <li key={hIdx} className="dev-highlight-row">
                                                    <span className="dev-bullet">&gt;</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <div className="dev-event-actions">
                                    {ev.socialLink && (
                                        <a
                                            href={ev.socialLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="dev-event-link"
                                        >
                                            <span>View Debrief &amp; Gallery</span>
                                            <span>↗</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Upcoming Event Teaser Bar */}
                <div className="dev-upcoming-teaser" data-reveal>
                    <div className="dev-teaser-content">
                        <div className="dev-teaser-badge">
                            <span className="dev-teaser-pulse" />
                            <span>NEXT FLAGSHIP INITIATIVE</span>
                        </div>
                        <h3 className="dev-teaser-title">Summer of CodeFest 3.0 &amp; Open Source Sprint</h3>
                        <p className="dev-teaser-desc">
                            Currently in R&amp;D: 24-hour hackathon, GSoC org maintainer mentorship, and bounty rewards.
                        </p>
                    </div>

                    <button
                        className="dev-teaser-btn"
                        onClick={() => navigate('/events')}
                    >
                        <span>Explore Event Details</span>
                        <span>→</span>
                    </button>
                </div>
            </div>
        </section>
    );
}

export default EventsSection;
