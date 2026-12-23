import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ALLOWED_TEAMS } from '../data/clubInfo';
import type { AllowedTeam } from '../data/clubInfo';
import './JoinClubPage.css';

interface FormState {
  name: string;
  email: string;
  phone: string;
  team: AllowedTeam | '';
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  team?: string;
  general?: string;
}

interface SubmittedData {
  id: string;
  name: string;
  team: string;
  email: string;
  submittedAt: string;
}

export function JoinClubPage() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    team: ''
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedData | null>(null);
  const [submissionFailed, setSubmissionFailed] = useState(false);

  // When successfully submitted or error occurs, scroll to top so user sees the state clearly
  useEffect(() => {
    if (submittedData || submissionFailed) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [submittedData, submissionFailed]);

  const validateField = (name: keyof FormState, value: string): string | undefined => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Full Name is required.';
        if (value.trim().length < 2) return 'Full Name must be at least 2 characters.';
        if (value.trim().length > 100) return 'Full Name cannot exceed 100 characters.';
        return undefined;

      case 'email': {
        if (!value.trim()) return 'VIT Bhopal Email is required.';
        const emailRegex = /^[a-zA-Z0-9._%+-]+@vitbhopal\.ac\.in$/i;
        if (!emailRegex.test(value.trim())) {
          return 'Please use your VIT Bhopal institutional email (@vitbhopal.ac.in).';
        }
        return undefined;
      }

      case 'phone': {
        if (!value.trim()) return 'Phone Number is required.';
        const clean = value.replace(/[\s-]/g, '');
        const indianPhoneRegex = /^(?:\+91|0)?[6-9]\d{9}$/;
        if (!indianPhoneRegex.test(clean)) {
          return 'Please enter a valid 10-digit Indian phone number.';
        }
        return undefined;
      }

      case 'team':
        if (!value) return 'Please select a team.';
        if (!ALLOWED_TEAMS.includes(value as AllowedTeam)) {
          return 'Please select a valid team from the options.';
        }
        return undefined;

      default:
        return undefined;
    }
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const validateAll = (): boolean => {
    const newErrors: FormErrors = {};
    (Object.keys(formData) as Array<keyof FormState>).forEach((field) => {
      const err = validateField(field, formData[field]);
      if (err) newErrors[field] = err;
    });

    setErrors(newErrors);
    setTouched({ name: true, email: true, phone: true, team: true });
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validateAll()) {
      return;
    }

    setIsSubmitting(true);
    setSubmissionFailed(false);
    setErrors((prev) => ({ ...prev, general: undefined }));

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        if (result.errors) {
          setErrors(result.errors);
        } else {
          setSubmissionFailed(true);
        }
        setIsSubmitting(false);
        return;
      }

      // Success transition
      setSubmittedData({
        id: result.data?.id || `APP-${Date.now().toString(36).toUpperCase()}`,
        name: formData.name,
        team: formData.team,
        email: formData.email,
        submittedAt: result.data?.submittedAt || new Date().toISOString()
      });
      setSubmissionFailed(false);
    } catch (err) {
      console.error('[JoinClubPage] Network submission error:', err);
      setSubmissionFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => {
    setSubmissionFailed(false);
  };

  // =========================================================================
  // SUCCESS STATE VIEW
  // =========================================================================
  if (submittedData) {
    return (
      <main className="dev-join-page">
        <div className="dev-join-container dev-success-container">
          {/* Breadcrumb Bar */}
          <div className="dev-join-topbar">
            <div className="dev-join-breadcrumbs">
              <Link to="/" className="dev-crumb-link">HOME</Link>
              <span className="dev-crumb-sep">/</span>
              <span className="dev-crumb-current">APPLICATION RECEIVED</span>
            </div>
            <div className="dev-join-page-eyebrow">
              <span className="dev-eyebrow-main">JOIN CLUB</span>
              <span className="dev-eyebrow-sub">// submission confirmed</span>
            </div>
          </div>

          <div className="dev-success-card">
            {/* Top Confirmation Badge */}
            <div className="dev-success-check-badge">
              <span className="dev-check-icon">✓</span>
              <span className="dev-check-title">APPLICATION RECEIVED</span>
            </div>

            <h1 className="dev-success-headline">You&apos;re officially on our radar.</h1>

            <div className="dev-success-message-body">
              <p className="dev-success-p">
                Thanks for your interest in joining <strong>GSoC Innovators Club</strong> at VIT Bhopal.
              </p>
              <p className="dev-success-p">
                We have received your application and our team will review it shortly.
              </p>
              <p className="dev-success-sub-p">
                You don&apos;t need to do anything else for now. If your application moves forward, we&apos;ll contact you using the details you provided.
              </p>
            </div>

            {/* Application Pipeline Status Indicator */}
            <div className="dev-pipeline-box">
              <div className="dev-pipeline-header">APPLICATION STATUS</div>
              <div className="dev-pipeline-steps">
                <div className="dev-step-item is-done">
                  <span className="step-dot done-dot">●</span>
                  <span className="step-label">Received</span>
                </div>
                <div className="dev-step-line is-active" />
                <div className="dev-step-item is-current">
                  <span className="step-dot current-dot">●</span>
                  <span className="step-label">Under Review</span>
                </div>
                <div className="dev-step-line" />
                <div className="dev-step-item is-pending">
                  <span className="step-dot pending-dot">○</span>
                  <span className="step-label">Next Step</span>
                </div>
              </div>
              <div className="dev-pipeline-footer">
                <code>// sit tight — we&apos;ll reach out soon</code>
              </div>
            </div>

            {/* Metadata Terminal Receipt */}
            <div className="dev-receipt-panel">
              <div className="receipt-row">
                <span className="receipt-tag">// APPLICATION ID</span>
                <span className="receipt-data mono highlight">{submittedData.id}</span>
              </div>
              <div className="receipt-row">
                <span className="receipt-tag">// APPLICANT NAME</span>
                <span className="receipt-data">{submittedData.name}</span>
              </div>
              <div className="receipt-row">
                <span className="receipt-tag">// TARGET COHORT</span>
                <span className="receipt-data badge-team">{submittedData.team} Team</span>
              </div>
              <div className="receipt-row">
                <span className="receipt-tag">// CONTACT EMAIL</span>
                <span className="receipt-data mono">{submittedData.email}</span>
              </div>
            </div>

            {/* Actions Row */}
            <div className="dev-success-actions">
              <Link to="/" className="dev-action-btn primary">
                <span>[ Back to Home ]</span>
              </Link>
              <Link to="/about" className="dev-action-btn secondary">
                <span>[ Explore the Club ]</span>
              </Link>
              <Link to="/projects" className="dev-action-btn secondary">
                <span>Explore Projects →</span>
              </Link>
            </div>

            <div className="dev-success-note">
              <span>// No further action needed · Duplicate submissions are suppressed</span>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // APPLICATION FORM VIEW (TWO-COLUMN REDESIGN)
  // =========================================================================
  return (
    <main className="dev-join-page">
      <div className="dev-join-container">
        {/* Application Header & Breadcrumb */}
        <div className="dev-join-topbar">
          <div className="dev-join-breadcrumbs">
            <Link to="/" className="dev-crumb-link">HOME</Link>
            <span className="dev-crumb-sep">/</span>
            <span className="dev-crumb-current">JOIN CLUB</span>
          </div>
          <div className="dev-join-page-eyebrow">
            <span className="dev-eyebrow-main">JOIN CLUB</span>
            <span className="dev-eyebrow-sub">// contributor application</span>
          </div>
        </div>

        {/* Global Error Banner if submission failed */}
        {submissionFailed && (
          <div className="dev-submission-error-banner" role="alert">
            <div className="err-badge-row">
              <span className="err-icon">!</span>
              <span className="err-title">APPLICATION NOT SUBMITTED</span>
            </div>
            <p className="err-desc">
              We couldn&apos;t submit your application right now. Please check your connection and try again.
            </p>
            <div className="err-action-row">
              <button type="button" className="dev-btn-retry" onClick={handleRetry}>
                [ Try Again ]
              </button>
            </div>
          </div>
        )}

        {/* Two-Column Desktop Grid Layout */}
        <div className="dev-join-split-grid">
          {/* LEFT SIDE: Engineering Community & Manifesto */}
          <section className="dev-join-left-col" aria-label="Why Join GSoC Innovators Club">
            <div className="dev-col-eyebrow">
              <span className="dev-eyebrow-tag">JOIN THE CLUB</span>
              <span className="dev-eyebrow-comment">// start contributing</span>
            </div>

            <h1 className="dev-manifesto-title">
              Build something that matters.
            </h1>

            <p className="dev-manifesto-desc">
              Join a community of developers, researchers, designers, organizers, and creators building together at VIT Bhopal.
            </p>

            {/* Why Join Section */}
            <div className="dev-why-join-block">
              <div className="dev-block-header">// WHY JOIN?</div>
              <ul className="dev-why-list">
                <li className="dev-why-item">
                  <span className="item-num">01</span>
                  <span className="item-text">Build real projects</span>
                </li>
                <li className="dev-why-item">
                  <span className="item-num">02</span>
                  <span className="item-text">Collaborate with developers</span>
                </li>
                <li className="dev-why-item">
                  <span className="item-num">03</span>
                  <span className="item-text">Learn through practical experience</span>
                </li>
                <li className="dev-why-item">
                  <span className="item-num">04</span>
                  <span className="item-text">Contribute to open source</span>
                </li>
                <li className="dev-why-item">
                  <span className="item-num">05</span>
                  <span className="item-text">Take ownership and lead</span>
                </li>
              </ul>
            </div>

            {/* Tasteful Terminal Snippet */}
            <div className="dev-terminal-widget" aria-hidden="true">
              <div className="term-bar">
                <div className="term-dots">
                  <span className="term-dot red" />
                  <span className="term-dot amber" />
                  <span className="term-dot green" />
                </div>
                <span className="term-name">bash — contributor-init</span>
              </div>
              <div className="term-content">
                <div className="term-line cmd">
                  <span className="term-prompt">$</span> ./join-club
                </div>
                <div className="term-line info">&gt; initializing application...</div>
                <div className="term-line info">&gt; selecting team...</div>
                <div className="term-line info">&gt; connecting contributor...</div>
                <div className="term-line status">
                  &gt; status: ready <span className="term-blink">_</span>
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT SIDE: Refined Application Form Panel */}
          <section className="dev-join-right-col" aria-label="Application Form">
            <div className="dev-form-panel">
              <div className="dev-panel-header">
                <div className="dev-panel-title">APPLICATION</div>
                <div className="dev-panel-sub">// tell us about yourself</div>
              </div>

              {errors.general && (
                <div className="dev-panel-inline-alert" role="alert">
                  <span>! {errors.general}</span>
                </div>
              )}

              <form className="dev-application-form" onSubmit={handleSubmit} noValidate>
                {/* Field 1: Full Name */}
                <div className={`dev-field-block ${errors.name && touched.name ? 'is-invalid' : ''}`}>
                  <label htmlFor="fullName" className="dev-field-label">
                    FULL NAME <span className="dev-req">*</span>
                  </label>
                  <div className="dev-input-box">
                    <input
                      id="fullName"
                      type="text"
                      name="name"
                      placeholder="Your name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      className="dev-input-control"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.name && touched.name)}
                      aria-describedby={errors.name && touched.name ? 'name-err' : undefined}
                      required
                    />
                  </div>
                  {errors.name && touched.name && (
                    <div id="name-err" className="dev-field-error-msg" role="alert">
                      ! {errors.name}
                    </div>
                  )}
                </div>

                {/* Field 2: VIT Bhopal Email */}
                <div className={`dev-field-block ${errors.email && touched.email ? 'is-invalid' : ''}`}>
                  <label htmlFor="vitEmail" className="dev-field-label">
                    VIT BHOPAL EMAIL <span className="dev-req">*</span>
                  </label>
                  <div className="dev-input-box">
                    <input
                      id="vitEmail"
                      type="email"
                      name="email"
                      placeholder="yourname@vitbhopal.ac.in"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      className="dev-input-control mono"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.email && touched.email)}
                      aria-describedby={errors.email && touched.email ? 'email-err' : undefined}
                      required
                    />
                  </div>
                  {errors.email && touched.email && (
                    <div id="email-err" className="dev-field-error-msg" role="alert">
                      ! Please use your VIT Bhopal institutional email.
                    </div>
                  )}
                </div>

                {/* Field 3: Phone Number */}
                <div className={`dev-field-block ${errors.phone && touched.phone ? 'is-invalid' : ''}`}>
                  <label htmlFor="phoneNumber" className="dev-field-label">
                    PHONE NUMBER <span className="dev-req">*</span>
                  </label>
                  <div className="dev-input-box">
                    <input
                      id="phoneNumber"
                      type="tel"
                      name="phone"
                      inputMode="tel"
                      placeholder="+91 XXXXX XXXXX"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      className="dev-input-control mono"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.phone && touched.phone)}
                      aria-describedby={errors.phone && touched.phone ? 'phone-err' : undefined}
                      required
                    />
                  </div>
                  {errors.phone && touched.phone && (
                    <div id="phone-err" className="dev-field-error-msg" role="alert">
                      ! {errors.phone}
                    </div>
                  )}
                </div>

                {/* Field 4: Team Dropdown */}
                <div className={`dev-field-block ${errors.team && touched.team ? 'is-invalid' : ''}`}>
                  <label htmlFor="teamSelect" className="dev-field-label">
                    TEAM <span className="dev-req">*</span>
                  </label>
                  <div className="dev-select-box">
                    <select
                      id="teamSelect"
                      name="team"
                      value={formData.team}
                      onChange={(e) => handleChange('team', e.target.value)}
                      onBlur={() => handleBlur('team')}
                      className="dev-select-control"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.team && touched.team)}
                      aria-describedby={errors.team && touched.team ? 'team-err' : undefined}
                      required
                    >
                      <option value="" disabled>Select a team</option>
                      {ALLOWED_TEAMS.map((teamName) => (
                        <option key={teamName} value={teamName}>
                          {teamName}
                        </option>
                      ))}
                    </select>
                    <span className="dev-select-glyph" aria-hidden="true">▼</span>
                  </div>
                  {errors.team && touched.team && (
                    <div id="team-err" className="dev-field-error-msg" role="alert">
                      ! {errors.team}
                    </div>
                  )}
                </div>

                {/* Submit Action */}
                <div className="dev-form-submit-row">
                  <button
                    type="submit"
                    className="dev-application-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span>&gt; Processing application...</span>
                    ) : (
                      <span>Submit Application →</span>
                    )}
                  </button>
                </div>

                {/* Privacy and Helper line */}
                <div className="dev-privacy-notice">
                  Your information will only be used for club recruitment and communication.
                </div>
              </form>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default JoinClubPage;
