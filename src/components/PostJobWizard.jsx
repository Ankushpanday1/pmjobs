import React, { useState } from 'react';

export default function PostJobWizard({ onSubmitJob, onClose }) {
  const [step, setStep] = useState(1);

  // Form states
  const [title, setTitle] = useState('');
  const [experience, setExperience] = useState('PM');
  const [workMode, setWorkMode] = useState('Remote');
  const [jobType, setJobType] = useState('Full-time');
  const [location, setLocation] = useState('');
  const [salaryMin, setSalaryMin] = useState(100000);
  const [salaryMax, setSalaryMax] = useState(150000);
  const [summary, setSummary] = useState('');

  const [company, setCompany] = useState('');
  const [tagline, setTagline] = useState('');
  const [logoColor, setLogoColor] = useState('hsl(263, 90%, 65%)');
  const [logoText, setLogoText] = useState('');

  const experienceLevels = ["APM", "PM", "Senior PM", "Lead / Principal", "Director", "VP / CPO"];

  const handleNextStep = () => {
    if (step === 1) {
      if (!title || !location || !summary) {
        alert("Please fill in the job title, location, and role summary.");
        return;
      }
    }
    if (step === 2) {
      if (!company || !tagline || !logoText) {
        alert("Please provide the company name, tagline, and logo initials.");
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newJob = {
      id: `custom-job-${Date.now()}`,
      title,
      company,
      tagline,
      logoColor,
      logoText: logoText.substring(0, 2).toUpperCase(),
      experience,
      workMode,
      jobType,
      location,
      salaryMin: Number(salaryMin),
      salaryMax: Number(salaryMax),
      featured: false,
      postedAt: "Just now",
      tags: ["New", experience, workMode],
      summary,
      responsibilities: [
        `Deliver high impact features in support of ${company}'s product strategy.`,
        "Collaborate closely with engineering, design, and analytics counterparts.",
        "Synthesize customer interviews and qualitative data into actionable requirements."
      ],
      requirements: [
        `Demonstrated PM capabilities matching ${experience} standard.`,
        "Excellent communication skills and background managing cross-functional targets.",
        "Empathy for builders and end-customers alike."
      ],
      benefits: [
        "Competitive startup compensation & equity allocations.",
        "Comprehensive healthcare and wellness programs.",
        "Hybrid/Remote working setup with equipment allowances."
      ]
    };
    onSubmitJob(newJob);
    setStep(4);
  };

  return (
    <div className="wizard-container">
      {/* Wizard Header Progress Indicator */}
      <div className="wizard-steps-header">
        <div className={`step-indicator ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>1</div>
        <div className={`step-indicator ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>2</div>
        <div className={`step-indicator ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>3</div>
        <div className={`step-indicator ${step >= 4 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>✓</div>
      </div>

      {step === 1 && (
        <div className="wizard-step-body">
          <h2 style={{ marginBottom: '1.5rem' }}>Step 1: Role Details</h2>
          <div className="form-group">
            <label>Job Title *</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g. Senior Growth Product Manager" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Experience Level</label>
              <select className="form-select" value={experience} onChange={(e) => setExperience(e.target.value)}>
                {experienceLevels.map(lvl => <option key={lvl} value={lvl}>{lvl}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Work Mode</label>
              <select className="form-select" value={workMode} onChange={(e) => setWorkMode(e.target.value)}>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Job Type</label>
              <select className="form-select" value={jobType} onChange={(e) => setJobType(e.target.value)}>
                <option value="Full-time">Full-time</option>
                <option value="Contract">Contract</option>
                <option value="Part-time">Part-time</option>
              </select>
            </div>
            <div className="form-group">
              <label>Location *</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. Austin, TX or Remote (US)" 
                value={location} 
                onChange={(e) => setLocation(e.target.value)} 
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Minimum Salary (USD / year)</label>
              <input 
                type="number" 
                className="form-input" 
                value={salaryMin} 
                onChange={(e) => setSalaryMin(e.target.value)} 
              />
            </div>
            <div className="form-group">
              <label>Maximum Salary (USD / year)</label>
              <input 
                type="number" 
                className="form-input" 
                value={salaryMax} 
                onChange={(e) => setSalaryMax(e.target.value)} 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Role Summary *</label>
            <textarea 
              className="form-textarea" 
              placeholder="Provide a high-level summary of what this PM role will accomplish..." 
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="wizard-step-body">
          <h2 style={{ marginBottom: '1.5rem' }}>Step 2: Company Details</h2>
          <div className="form-group">
            <label>Company Name *</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g. Acme Corp" 
              value={company} 
              onChange={(e) => setCompany(e.target.value)} 
            />
          </div>

          <div className="form-group">
            <label>Company Tagline *</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g. Scaling developer tools globally" 
              value={tagline} 
              onChange={(e) => setTagline(e.target.value)} 
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Logo Initials (Max 2 letters) *</label>
              <input 
                type="text" 
                className="form-input" 
                maxLength="2"
                placeholder="e.g. AC" 
                value={logoText} 
                onChange={(e) => setLogoText(e.target.value)} 
              />
            </div>
            <div className="form-group">
              <label>Theme Brand Color</label>
              <input 
                type="color" 
                className="form-input" 
                style={{ height: '42px', padding: '2px' }}
                value={logoColor} 
                onChange={(e) => setLogoColor(e.target.value)} 
              />
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="wizard-step-body">
          <h2 style={{ marginBottom: '1.5rem' }}>Step 3: Preview Job Card</h2>
          <div className="preview-title">Board Card Mockup</div>

          {/* Interactive Card Preview */}
          <div className="job-card featured" style={{ cursor: 'default', pointerEvents: 'none' }}>
            <div className="job-card-main">
              <div 
                className="company-logo-bubble" 
                style={{ backgroundColor: logoColor }}
              >
                {logoText.substring(0, 2).toUpperCase() || "PM"}
              </div>
              <div className="job-card-details">
                <h3 className="job-card-title">{title || "Untitled Role"}</h3>
                <div className="job-card-company">
                  {company || "Company Name"}
                  <span className="job-tagline">• {tagline || "Tagline"}</span>
                </div>
                
                <div className="job-meta-row">
                  <span className="job-meta-item">
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {location || "Location"} ({workMode})
                  </span>
                  <span className="job-meta-item">
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                      <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                    </svg>
                    {experience}
                  </span>
                  <span className="job-meta-item">
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                    {jobType}
                  </span>
                </div>

                <div className="job-tags-row">
                  <span className="tag-badge featured-tag">Featured</span>
                  <span className="tag-badge">New</span>
                  <span className="tag-badge">{experience}</span>
                  <span className="tag-badge">{workMode}</span>
                </div>
              </div>
            </div>

            <div className="job-card-right">
              <button className="bookmark-icon-btn">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
                </svg>
              </button>
              <div>
                <div className="job-salary-badge">
                  ${(Number(salaryMin)/1000).toFixed(0)}k - ${(Number(salaryMax)/1000).toFixed(0)}k
                </div>
                <div className="job-posted-time">Just now</div>
              </div>
            </div>
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '1.5rem', lineHeight: '1.5' }}>
            * Looks good? Proceed to submit your listing. The position will instantly become active on the primary PM job search feed.
          </p>
        </div>
      )}

      {step === 4 && (
        <div className="success-screen">
          <div className="success-icon-wrapper">
            <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2>Job Successfully Posted!</h2>
          <p style={{ color: 'var(--text-muted)', margin: '1rem 0 2rem 0' }}>
            Your Product Manager position has been verified and loaded into the main directory. Interested PM applicants can now view, save, and submit applications.
          </p>
          <button className="apply-btn" style={{ maxWidth: '200px', display: 'inline-block' }} onClick={onClose}>
            Return to Directory
          </button>
        </div>
      )}

      {/* Wizard Action Footer */}
      {step < 4 && (
        <div className="wizard-footer">
          {step > 1 ? (
            <button className="btn-secondary" onClick={handlePrevStep}>Back</button>
          ) : (
            <button className="btn-secondary" onClick={onClose}>Cancel</button>
          )}

          {step < 3 ? (
            <button className="apply-btn" style={{ flex: 'none', padding: '0.65rem 1.75rem' }} onClick={handleNextStep}>Next Step</button>
          ) : (
            <button className="apply-btn" style={{ flex: 'none', padding: '0.65rem 1.75rem' }} onClick={handleSubmit}>Publish Listing</button>
          )}
        </div>
      )}
    </div>
  );
}
