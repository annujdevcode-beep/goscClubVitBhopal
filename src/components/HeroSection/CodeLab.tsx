import React, { useState } from 'react';
import './CodeLab.css';

type TabKey = 'workflow' | 'manifest' | 'proposal';

interface FileTab {
    key: TabKey;
    filename: string;
    icon: string;
    content: string;
    language: string;
}

const fileTabs: FileTab[] = [
    {
        key: 'workflow',
        filename: 'contribute.sh',
        icon: '⚡',
        language: 'bash',
        content: `#!/usr/bin/env bash
# Clone repository & initialize dev environment
git clone https://github.com/GSOC-Innovators-Club/community.git
cd community && npm install

# Create milestone feature branch
git checkout -b feat/first-pr-contribution

# Verify test suites & linting standards
npm run test && npm run lint

# Commit changes and push for peer code review
git commit -m "feat(core): implement high-performance pipeline"
git push origin feat/first-pr-contribution
# ✔ Ready for peer review on GitHub!`
    },
    {
        key: 'manifest',
        filename: 'org_manifest.json',
        icon: '{ }',
        language: 'json',
        content: `{
  "organization": "GSoC Mera Club",
  "domain": "Open Source Engineering Collective",
  "institution": "VIT Bhopal University",
  "facultyMentor": "Dr. Javed Sheikh",
  "ecosystem": {
    "activeContributors": 100,
    "repositories": 5,
    "programs": ["GSoC", "LFX", "MLH", "SOCF 2.0"]
  },
  "status": "ready-to-ship"
}`
    },
    {
        key: 'proposal',
        filename: 'gsoc_proposal.md',
        icon: '📝',
        language: 'markdown',
        content: `# GSoC 2025 Proposal Scaffold
**Project**: Distributed Observability Agent
**Community**: GSoC Mera Club (VIT Bhopal)

### Core Milestones:
- [x] Phase 1: High-throughput async scheduler engine
- [x] Phase 2: Lightweight eBPF telemetry hooks
- [ ] Phase 3: Automated benchmark & CI/CD pipeline
- [ ] Phase 4: Production documentation & release`
    }
];

export const CodeLab: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TabKey>('workflow');
    const [copied, setCopied] = useState(false);

    const currentFile = fileTabs.find((t) => t.key === activeTab) || fileTabs[0];

    const handleCopy = () => {
        navigator.clipboard.writeText(currentFile.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="dev-terminal-window">
            {/* Terminal Header Bar */}
            <div className="dev-terminal-header">
                <div className="dev-window-controls">
                    <span className="window-dot dot-red" />
                    <span className="window-dot dot-yellow" />
                    <span className="window-dot dot-green" />
                </div>

                {/* Tabs */}
                <div className="dev-terminal-tabs">
                    {fileTabs.map((tab) => (
                        <button
                            key={tab.key}
                            className={`dev-terminal-tab ${activeTab === tab.key ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.key)}
                        >
                            <span className="dev-tab-icon">{tab.icon}</span>
                            <span className="dev-tab-name">{tab.filename}</span>
                        </button>
                    ))}
                </div>

                {/* Copy Button */}
                <button
                    className="dev-terminal-copy"
                    onClick={handleCopy}
                    title="Copy snippet"
                    aria-label="Copy snippet"
                >
                    {copied ? (
                        <span className="dev-copied-text">✓ Copied</span>
                    ) : (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Code Editor Body */}
            <div className="dev-terminal-body">
                <pre className="dev-terminal-code">
                    <code>
                        {currentFile.content.split('\n').map((line, idx) => {
                            const isComment = line.trim().startsWith('#');
                            const isPrompt = line.trim().startsWith('git ') || line.trim().startsWith('cd ') || line.trim().startsWith('npm ');
                            return (
                                <div key={idx} className="dev-terminal-line">
                                    <span className="dev-line-num">{idx + 1}</span>
                                    <span className={`dev-line-content ${isComment ? 'is-comment' : ''} ${isPrompt ? 'is-command' : ''}`}>
                                        {line}
                                    </span>
                                </div>
                            );
                        })}
                    </code>
                </pre>
            </div>

            {/* Terminal Status Footer */}
            <div className="dev-terminal-footer">
                <div className="dev-status-left">
                    <span className="dev-branch-icon"></span>
                    <span className="dev-branch-name">main</span>
                    <span className="dev-status-divider">•</span>
                    <span className="dev-encoding">UTF-8</span>
                    <span className="dev-status-divider">•</span>
                    <span className="dev-lang-tag">{currentFile.language}</span>
                </div>
                <div className="dev-status-right">
                    <span className="dev-status-dot" />
                    <span>clean tree</span>
                </div>
            </div>
        </div>
    );
};

export default CodeLab;
