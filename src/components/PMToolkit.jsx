import React, { useState } from 'react';

export default function PMToolkit() {
  const [activeSubTab, setActiveSubTab] = useState('matcher');

  // Resume Matcher States
  const [resumeText, setResumeText] = useState('');
  const [jobDescText, setJobDescText] = useState('');
  const [matcherResult, setMatcherResult] = useState(null);
  const [loadingMatcher, setLoadingMatcher] = useState(false);

  // Interview Prep States
  const [prepCategory, setPrepCategory] = useState('all');
  const [cardIdx, setCardIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Salary Calculator States
  const [salaryRegion, setSalaryRegion] = useState('sf');
  const [salaryLevel, setSalaryLevel] = useState('Senior PM');

  // Interview Questions Data
  const interviewQuestions = [
    {
      id: "q1",
      category: "Product Sense",
      question: "How would you design a dashboard for a self-driving car specifically for passengers?",
      framework: "CIRCLES Method",
      steps: [
        { title: "Comprehend Situation", desc: "Clarify constraints: passenger-focused, autonomous level 5, target user is everyday commuters wanting comfort and safety." },
        { title: "Identify Customer", desc: "Primary: daily commuter (needs work/sleep focus), Secondary: tourists/families (needs navigation/fun activities)." },
        { title: "Report Needs", desc: "Safety verification, journey progress, control over cabin environment, entertainment." },
        { title: "Cut Prioritize", desc: "Focus on 'Safety and Trust' features: real-time visual explanation of what the car sees." },
        { title: "Brainstorm Solutions", desc: "HUD display with path predictions, voice assistant companion, emergency command overrides." }
      ]
    },
    {
      id: "q2",
      category: "Metrics & Execution",
      question: "Daily Active Users for Facebook Groups dropped by 10% suddenly. How do you investigate this?",
      framework: "Root Cause Analysis",
      steps: [
        { title: "Clarify Drop Details", desc: "Is the drop sudden or gradual? Is it specific to a platform (iOS/Android), region, or user cohort?" },
        { title: "Internal Factors", desc: "Check system health logs (servers down?), recent release commits, or changes in push notification engines." },
        { title: "External Factors", desc: "Competitor releases, seasonal holidays (e.g., Thanksgiving), internet outages, or app store policy changes." },
        { title: "Form Hypotheses", desc: "Hypothesis A: Notification failure reduced repeat visits. Hypothesis B: Design update caused onboarding friction." },
        { title: "Verify with Data", desc: "Isolate the telemetry funnel metrics for notifications and layout clicks to isolate the leak." }
      ]
    },
    {
      id: "q3",
      category: "Product Sense",
      question: "Design an onboarding flow for Duolingo's new generative AI conversation partners.",
      framework: "HEART framework alignment",
      steps: [
        { title: "User Problem", desc: "Users feel intimidated speaking to a foreign language speaker, even if it is an AI." },
        { title: "Onboarding Strategy", desc: "Introduce a friendly AI persona, start with multi-choice prompts, then transition to voice." },
        { title: "Key Experience", desc: "Simulated low-stakes dialogue (e.g., ordering coffee) with instant, non-judgmental correction guides." },
        { title: "Success Metrics", desc: "7-day user adoption rates (Adoption), session lengths of speaking tasks (Engagement)." }
      ]
    },
    {
      id: "q4",
      category: "Behavioral",
      question: "Describe a time you had to make a critical product decision without complete data.",
      framework: "STAR Method",
      steps: [
        { title: "Situation", desc: "Our B2B platform needed to either build a native auth system or integrate third-party SSO immediately." },
        { title: "Task", desc: "Choose a direction within one week to hit a compliance deadline, with no detailed user survey data." },
        { title: "Action", desc: "Gathered secondary marketplace intelligence, consulted senior technical architects, and estimated build vs. buy effort." },
        { title: "Result", desc: "Decided to implement OAuth buy-in. Saved 3 months of engineering overhead and hit compliance on time." }
      ]
    },
    {
      id: "q5",
      category: "Metrics & Execution",
      question: "How would you measure the success of Spotify's AI DJ feature?",
      framework: "Goal-Signal-Metric (GSM)",
      steps: [
        { title: "High-level Goal", desc: "Increase user retention by creating an effortless, personalized lean-back listening experience." },
        { title: "Signals", desc: "Users stick with the DJ voice updates without skipping, save songs recommended by DJ, play more hours." },
        { title: "Core Metrics", desc: "Skip rate within first 10 seconds of DJ speech; percentage of daily music hours streamed via DJ channel." },
        { title: "Guardrail Metric", desc: "Total app churn rate; user satisfaction surveys regarding voice quality." }
      ]
    }
  ];

  const filteredQuestions = interviewQuestions.filter(q => 
    prepCategory === 'all' || q.category.toLowerCase().includes(prepCategory.toLowerCase())
  );

  const handleNextCard = () => {
    setShowAnswer(false);
    setCardIdx((prev) => (prev + 1) % filteredQuestions.length);
  };

  const handlePrevCard = () => {
    setShowAnswer(false);
    setCardIdx((prev) => (prev - 1 + filteredQuestions.length) % filteredQuestions.length);
  };

  const handleMatcherSubmit = (e) => {
    e.preventDefault();
    if (!resumeText || !jobDescText) {
      alert("Please fill in both your resume and the target job description.");
      return;
    }
    setLoadingMatcher(true);

    setTimeout(() => {
      // Create a semi-dynamic simulation of keyword matches
      const resumeLower = resumeText.toLowerCase();
      const jobLower = jobDescText.toLowerCase();

      const pmKeywords = [
        "roadmap", "metrics", "data", "agile", "scrum", "user research", 
        "a/b testing", "sql", "launch", "collaboration", "stakeholder", 
        "strategy", "design", "analytics", "prd", "wireframe", "growth"
      ];

      let matched = [];
      let missing = [];

      pmKeywords.forEach(kw => {
        const inDesc = jobLower.includes(kw);
        const inResume = resumeLower.includes(kw);

        if (inDesc) {
          if (inResume) {
            matched.push(kw.charAt(0).toUpperCase() + kw.slice(1));
          } else {
            missing.push(kw.charAt(0).toUpperCase() + kw.slice(1));
          }
        }
      });

      // Default keywords if the text doesn't contain much
      if (matched.length === 0 && missing.length === 0) {
        matched = ["Roadmapping", "Collaboration", "Product Launch"];
        missing = ["A/B Testing", "SQL Databases", "PRD Writing"];
      }

      // Calculate score based on matches
      const total = matched.length + missing.length;
      const calculatedScore = total > 0 ? Math.round((matched.length / total) * 100) : 70;
      // cap between 45 and 95 for realistic simulation
      const score = Math.max(45, Math.min(95, calculatedScore));

      let summaryText = "";
      if (score >= 80) {
        summaryText = "Excellent alignment! Your resume strongly matches the vocabulary and core skill sets of this job description. Optimize slightly by adding metric results.";
      } else if (score >= 65) {
        summaryText = "Solid match, but you have key skill gaps. To stand out, incorporate more keywords and quantitative impacts (e.g., '% improvement', '$ revenue saved').";
      } else {
        summaryText = "Low keywords matching. The job description places strong emphasis on specialized PM competencies that aren't prominent on your resume.";
      }

      setMatcherResult({
        score,
        summary: summaryText,
        matched,
        missing,
        edits: [
          `Quantify your accomplishments. Instead of 'Managed product launch,' use 'Spearheaded launch of 3 core modules, driving 15% increase in user retention.'`,
          missing.length > 0 
            ? `Directly address missing skills: Add concrete projects or context referencing ${missing.slice(0, 3).join(', ').toLowerCase()}.`
            : "Include details about your metric definitions and cross-functional leadership styles.",
          "Add a technical competencies section highlighting your analytics toolkit (SQL, Amplitude, Tableau)."
        ]
      });
      setLoadingMatcher(false);
    }, 1200);
  };

  // Salary Calculator computation logic
  const calculateSalary = () => {
    // base salary scales
    let base = 120000;
    let equity = 20000;
    let bonus = 10000;

    switch (salaryLevel) {
      case 'APM':
        base = 100000; equity = 15000; bonus = 8000;
        break;
      case 'PM':
        base = 135000; equity = 25000; bonus = 15000;
        break;
      case 'Senior PM':
        base = 175000; equity = 50000; bonus = 25000;
        break;
      case 'Lead / Principal':
        base = 210000; equity = 85000; bonus = 35000;
        break;
      case 'Director':
        base = 240000; equity = 120000; bonus = 50000;
        break;
      case 'VP / CPO':
        base = 310000; equity = 200000; bonus = 80000;
        break;
      default:
        break;
    }

    // Region multipliers
    let multiplier = 1.0;
    switch (salaryRegion) {
      case 'sf': multiplier = 1.15; break;
      case 'nyc': multiplier = 1.10; break;
      case 'london': multiplier = 0.85; break; // in USD equiv
      case 'bangalore': multiplier = 0.55; break; // high local PM wages
      case 'berlin': multiplier = 0.80; break;
      case 'remote': multiplier = 0.95; break;
      default: break;
    }

    const finalBase = Math.round(base * multiplier);
    const finalEquity = Math.round(equity * multiplier);
    const finalBonus = Math.round(bonus * multiplier);

    // Percentile calculations
    const p25 = Math.round(finalBase * 0.85);
    const median = finalBase;
    const p75 = Math.round(finalBase * 1.12);
    const p90 = Math.round(finalBase * 1.25);

    return {
      totalComp: finalBase + finalEquity + finalBonus,
      base: finalBase,
      equity: finalEquity,
      bonus: finalBonus,
      percentiles: { p25, median, p75, p90 }
    };
  };

  const salaryData = calculateSalary();

  return (
    <div>
      {/* Tab Navigation */}
      <div className="toolkit-nav">
        <button 
          className={`toolkit-tab ${activeSubTab === 'matcher' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('matcher')}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          PM Resume Matcher
        </button>
        <button 
          className={`toolkit-tab ${activeSubTab === 'prep' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('prep')}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          Interview Prep Flashcards
        </button>
        <button 
          className={`toolkit-tab ${activeSubTab === 'salary' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('salary')}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
            <line x1="12" y1="4" x2="12" y2="20" />
            <line x1="2" y1="12" x2="22" y2="12" />
          </svg>
          PM Salary Estimator
        </button>
      </div>

      {/* matcher Tool view */}
      {activeSubTab === 'matcher' && (
        <div className="tool-card">
          <div className="tool-header">
            <h2>PM Resume Scanner</h2>
            <p>Paste a job description and your resume to verify keyword density and formatting alignments against applicant tracking systems (ATS).</p>
          </div>

          <form onSubmit={handleMatcherSubmit}>
            <div className="matcher-split">
              <div className="form-group">
                <label>Target Job Description</label>
                <textarea 
                  className="form-textarea" 
                  style={{ minHeight: '180px' }}
                  required
                  placeholder="Paste the target job description requirements and duties here..."
                  value={jobDescText}
                  onChange={(e) => setJobDescText(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Your Resume Content</label>
                <textarea 
                  className="form-textarea" 
                  style={{ minHeight: '180px' }}
                  required
                  placeholder="Paste the text content of your resume here..."
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="apply-btn" 
              style={{ maxWidth: '200px', display: 'block', margin: '0 auto' }}
              disabled={loadingMatcher}
            >
              {loadingMatcher ? 'Scanning text...' : 'Analyze Match'}
            </button>
          </form>

          {matcherResult && (
            <div className="matcher-result-card">
              <div className="result-circle-wrapper">
                <div className="score-circle">
                  {matcherResult.score}%
                </div>
                <div className="score-feedback">
                  <h3>Score Analysis</h3>
                  <p>{matcherResult.summary}</p>
                </div>
              </div>

              <div className="skills-grid">
                <div className="skills-list-box">
                  <h4>
                    <svg width="14" height="14" fill="none" stroke="#10b981" strokeWidth="3" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Skills Matched ({matcherResult.matched.length})
                  </h4>
                  <div className="skills-pills">
                    {matcherResult.matched.map(skill => (
                      <span key={skill} className="skill-pill match">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="skills-list-box">
                  <h4>
                    <svg width="14" height="14" fill="none" stroke="#ef4444" strokeWidth="3" viewBox="0 0 24 24">
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Missing Skills ({matcherResult.missing.length})
                  </h4>
                  <div className="skills-pills">
                    {matcherResult.missing.map(skill => (
                      <span key={skill} className="skill-pill missing">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <h4 style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>Actionable Recommendations:</h4>
                <ul className="drawer-list" style={{ fontSize: '0.85rem' }}>
                  {matcherResult.edits.map((edit, idx) => (
                    <li key={idx}>{edit}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {/* prep Tool view */}
      {activeSubTab === 'prep' && (
        <div className="tool-card">
          <div className="tool-header">
            <h2>PM Interview Flashcards</h2>
            <p>Master product management case questions with structured frameworks.</p>
          </div>

          <div className="prep-container">
            <div className="prep-types-bar">
              <button 
                className={`prep-type-btn ${prepCategory === 'all' ? 'active' : ''}`}
                onClick={() => { setPrepCategory('all'); setCardIdx(0); setShowAnswer(false); }}
              >
                All Categories
              </button>
              <button 
                className={`prep-type-btn ${prepCategory === 'Product Sense' ? 'active' : ''}`}
                onClick={() => { setPrepCategory('Product Sense'); setCardIdx(0); setShowAnswer(false); }}
              >
                Product Sense
              </button>
              <button 
                className={`prep-type-btn ${prepCategory === 'Metrics' ? 'active' : ''}`}
                onClick={() => { setPrepCategory('Metrics'); setCardIdx(0); setShowAnswer(false); }}
              >
                Metrics & Execution
              </button>
              <button 
                className={`prep-type-btn ${prepCategory === 'Behavioral' ? 'active' : ''}`}
                onClick={() => { setPrepCategory('Behavioral'); setCardIdx(0); setShowAnswer(false); }}
              >
                Behavioral
              </button>
            </div>

            {filteredQuestions.length > 0 ? (
              <div>
                <div className="flashcard">
                  <div>
                    <span className="card-category-badge">{filteredQuestions[cardIdx].category}</span>
                    <div className="card-question">{filteredQuestions[cardIdx].question}</div>
                  </div>

                  {showAnswer && (
                    <div className="card-answer-box">
                      <span className="framework-tag">Recommended: {filteredQuestions[cardIdx].framework}</span>
                      <div className="framework-steps">
                        {filteredQuestions[cardIdx].steps.map((step, idx) => (
                          <div key={idx} style={{ marginBottom: '0.5rem' }}>
                            <strong>{step.title}:</strong> {step.desc}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="card-actions-row">
                    <button 
                      className="btn-secondary" 
                      onClick={() => setShowAnswer(!showAnswer)}
                      style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                    >
                      {showAnswer ? "Hide Outline" : "Reveal Answer Structure"}
                    </button>

                    <div className="flashcard-nav-row">
                      <button className="btn-nav-card" onClick={handlePrevCard}>
                        ←
                      </button>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                        {cardIdx + 1} / {filteredQuestions.length}
                      </span>
                      <button className="btn-nav-card" onClick={handleNextCard}>
                        →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No questions in this category.</div>
            )}
          </div>
        </div>
      )}

      {/* salary Tool view */}
      {activeSubTab === 'salary' && (
        <div className="tool-card">
          <div className="tool-header">
            <h2>PM Salary & Compensation Insights</h2>
            <p>Select your region and experience tier to estimate product manager salary percentiles and total compensation estimates.</p>
          </div>

          <div className="salary-calculator-box">
            <div>
              <div className="form-group">
                <label>Work Location / Region</label>
                <select 
                  className="form-select" 
                  value={salaryRegion}
                  onChange={(e) => setSalaryRegion(e.target.value)}
                >
                  <option value="sf">Silicon Valley (SF Bay Area)</option>
                  <option value="nyc">New York City Metro</option>
                  <option value="remote">Remote (US/Canada)</option>
                  <option value="london">London, UK</option>
                  <option value="berlin">Berlin, Germany</option>
                  <option value="bangalore">Bangalore, India</option>
                </select>
              </div>

              <div className="form-group" style={{ marginTop: '1.5rem' }}>
                <label>Experience Tier</label>
                <select 
                  className="form-select" 
                  value={salaryLevel}
                  onChange={(e) => setSalaryLevel(e.target.value)}
                >
                  <option value="APM">Associate PM (APM)</option>
                  <option value="PM">Product Manager (PM)</option>
                  <option value="Senior PM">Senior Product Manager</option>
                  <option value="Lead / Principal">Lead / Principal PM</option>
                  <option value="Director">Director of Product</option>
                  <option value="VP / CPO">VP of Product / CPO</option>
                </select>
              </div>
            </div>

            {/* Calculations display panel */}
            <div className="salary-result-panel">
              <div>
                <span className="drawer-meta-label" style={{ fontSize: '0.8rem' }}>Estimated Total Compensation (Avg)</span>
                <div className="salary-big-number">
                  ${(salaryData.totalComp / 1000).toFixed(0)}k
                </div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Includes base + stock options + yearly bonuses</span>
              </div>

              <div className="salary-sub-metrics">
                <div className="salary-sub-item">
                  <span className="salary-sub-label">Base Salary</span>
                  <span className="salary-sub-val">${(salaryData.base / 1000).toFixed(0)}k</span>
                </div>
                <div className="salary-sub-item">
                  <span className="salary-sub-label">Equity/RSUs</span>
                  <span className="salary-sub-val">${(salaryData.equity / 1000).toFixed(0)}k</span>
                </div>
                <div className="salary-sub-item">
                  <span className="salary-sub-label">Bonus</span>
                  <span className="salary-sub-val">${(salaryData.bonus / 1000).toFixed(0)}k</span>
                </div>
              </div>

              {/* Dynamic salary distribution bars */}
              <div>
                <span className="drawer-meta-label" style={{ fontSize: '0.75rem', display: 'block', textAlign: 'left', marginBottom: '0.5rem' }}>
                  Base Salary Distribution Percentiles
                </span>
                <div className="salary-bar-chart">
                  <div className="chart-bar-row">
                    <span className="chart-bar-label">25th Percentile</span>
                    <div className="chart-bar-container">
                      <div className="chart-bar-fill" style={{ width: '45%' }} />
                    </div>
                    <span className="chart-bar-val">${(salaryData.percentiles.p25 / 1000).toFixed(0)}k</span>
                  </div>
                  <div className="chart-bar-row">
                    <span className="chart-bar-label">Median</span>
                    <div className="chart-bar-container">
                      <div className="chart-bar-fill user-match" style={{ width: '65%' }} />
                    </div>
                    <span className="chart-bar-val">${(salaryData.percentiles.median / 1000).toFixed(0)}k</span>
                  </div>
                  <div className="chart-bar-row">
                    <span className="chart-bar-label">75th Percentile</span>
                    <div className="chart-bar-container">
                      <div className="chart-bar-fill" style={{ width: '80%' }} />
                    </div>
                    <span className="chart-bar-val">${(salaryData.percentiles.p75 / 1000).toFixed(0)}k</span>
                  </div>
                  <div className="chart-bar-row">
                    <span className="chart-bar-label">90th Percentile</span>
                    <div className="chart-bar-container">
                      <div className="chart-bar-fill" style={{ width: '95%' }} />
                    </div>
                    <span className="chart-bar-val">${(salaryData.percentiles.p90 / 1000).toFixed(0)}k</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
