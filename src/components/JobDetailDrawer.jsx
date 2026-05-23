import React, { useState, useEffect } from 'react';

export default function JobDetailDrawer({ job, onClose }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [resumeName, setResumeName] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [aiTone, setAiTone] = useState('metrics');
  const [generatingAi, setGeneratingAi] = useState(false);

  useEffect(() => {
    if (job) {
      // Trigger sliding transition
      const timer = setTimeout(() => setIsOpen(true), 50);
      return () => clearTimeout(timer);
    } else {
      setIsOpen(false);
    }
  }, [job]);

  if (!job) return null;

  const handleCloseDrawer = () => {
    setIsOpen(false);
    setTimeout(onClose, 300); // match transition
  };

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setResumeName(e.target.files[0].name);
    }
  };

  const handleGenerateCoverLetter = () => {
    setGeneratingAi(true);
    setTimeout(() => {
      let draft = '';
      if (aiTone === 'metrics') {
        draft = `Dear Hiring Team at ${job.company},

I am writing to express my strong interest in the ${job.title} position. As a product manager focused on driving measurable outcomes, I have a history of moving key business metrics. 

In my previous roles, I led development teams to shipping features that improved active user metrics by 22% and reduced pipeline latencies by 30%. I am eager to apply my structured, data-driven approach to product development to solve complex challenges for the ${job.title} squad at ${job.company}.

Sincerely,
${name || '[Your Name]'}`;
      } else if (aiTone === 'customer') {
        draft = `Dear Team ${job.company},

I am incredibly excited to apply for the ${job.title} role. I have been a long-time admirer of ${job.company}'s customer empathy and focus on user experience.

My product philosophy centers on continuous discovery and validation. I believe that talking directly with users is the only way to build sticky, intuitive features. I've conducted over 60 user research sessions in my previous project, which led directly to redesigning our checkout workflow and increasing customer satisfaction scores by 18 points. I look forward to bringing this user-centric passion to your team.

Best regards,
${name || '[Your Name]'}`;
      } else {
        draft = `Hi ${job.company} Team,

I'm applying for the ${job.title} opening because my experience aligns perfectly with your goals.

Over the past few years, I've specialized in shipping developer platforms and B2B workflows under compressed schedules. I am highly collaborative, comfortable with ambiguity, and technical enough to sync closely with your engineering team. Let's build something great together.

Cheers,
${name || '[Your Name]'}`;
      }
      setCoverLetter(draft);
      setGeneratingAi(false);
    }, 900);
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    // Validate
    if (!name || !email || !resumeName) {
      alert("Please fill in all required fields and upload your resume.");
      return;
    }
    setShowSuccess(true);
  };

  const handleResetApplication = () => {
    setShowSuccess(false);
    setShowApplyModal(false);
    setName('');
    setEmail('');
    setResumeName('');
    setCoverLetter('');
  };

  return (
    <>
      {/* Detail Drawer */}
      <div className={`drawer-backdrop ${isOpen ? 'open' : ''}`} onClick={handleCloseDrawer}>
        <div className="drawer-container" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <span className="job-posted-time">Posted {job.postedAt}</span>
            <button className="close-btn" onClick={handleCloseDrawer}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="drawer-body">
            <div className="drawer-job-title-row">
              <div 
                className="company-logo-bubble" 
                style={{ backgroundColor: job.logoColor || 'hsl(220, 20%, 35%)', width: '64px', height: '64px', fontSize: '1.5rem' }}
              >
                {job.logoText || job.company.substring(0, 2)}
              </div>
              <div className="drawer-job-info">
                <h2>{job.title}</h2>
                <div className="company-name">{job.company}</div>
              </div>
            </div>

            <div className="drawer-meta-grid">
              <div className="drawer-meta-box">
                <span className="drawer-meta-label">Location</span>
                <span className="drawer-meta-val">{job.location}</span>
              </div>
              <div className="drawer-meta-box">
                <span className="drawer-meta-label">Salary Range</span>
                <span className="drawer-meta-val">${(job.salaryMin/1000).toFixed(0)}k - ${(job.salaryMax/1000).toFixed(0)}k</span>
              </div>
              <div className="drawer-meta-box">
                <span className="drawer-meta-label">Experience</span>
                <span className="drawer-meta-val">{job.experience}</span>
              </div>
              <div className="drawer-meta-box">
                <span className="drawer-meta-label">Work Mode</span>
                <span className="drawer-meta-val">{job.workMode}</span>
              </div>
            </div>

            <div className="drawer-section">
              <h3 className="drawer-section-title">Role Summary</h3>
              <p>{job.summary}</p>
            </div>

            {job.responsibilities && (
              <div className="drawer-section">
                <h3 className="drawer-section-title">Key Responsibilities</h3>
                <ul className="drawer-list">
                  {job.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {job.requirements && (
              <div className="drawer-section">
                <h3 className="drawer-section-title">Who You Are</h3>
                <ul className="drawer-list">
                  {job.requirements.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {job.benefits && (
              <div className="drawer-section">
                <h3 className="drawer-section-title">Perks & Benefits</h3>
                <ul className="drawer-list">
                  {job.benefits.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="drawer-footer">
            <button className="drawer-share-btn" onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert("Job link copied to clipboard!");
            }} title="Copy Job Link">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M8.684 10.742l5.136-2.568m0 5.652l-5.136-2.568M19 19a3 3 0 11-6 0 3 3 0 016 0zM7 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <button className="apply-btn" onClick={() => setShowApplyModal(true)}>
              Apply For This Role
            </button>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <div className={`modal-backdrop ${showApplyModal ? 'open' : ''}`} onClick={() => setShowApplyModal(false)}>
        <div className="modal-container" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h3>Apply for {job.title} at {job.company}</h3>
            <button className="close-btn" onClick={() => setShowApplyModal(false)}>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="modal-body">
            {!showSuccess ? (
              <form onSubmit={handleSubmitApplication}>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input" 
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input 
                      type="email" 
                      required 
                      className="form-input" 
                      placeholder="jane@pm.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Resume (PDF, DOCX) *</label>
                  {!resumeName ? (
                    <label className="file-drop-area">
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ margin: '0 auto 0.5rem auto', display: 'block' }}>
                        <path d="M12 4v16m8-8H4" />
                      </svg>
                      <span className="file-drop-text">
                        <span>Upload a file</span> or drag & drop here
                      </span>
                      <input 
                        type="file" 
                        accept=".pdf,.docx,.doc" 
                        style={{ display: 'none' }} 
                        onChange={handleFileUpload} 
                      />
                    </label>
                  ) : (
                    <div className="file-uploaded-info">
                      <span>📄 {resumeName}</span>
                      <button type="button" className="remove-file-btn" onClick={() => setResumeName('')}>Remove</button>
                    </div>
                  )}
                </div>

                {/* AI Cover Letter Generator */}
                <div className="ai-helper-box">
                  <div className="ai-helper-header">
                    <span>💡 Cover Letter Assistant</span>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <select 
                        className="form-select" 
                        style={{ padding: '0.15rem 0.5rem', fontSize: '0.75rem', width: 'auto', background: 'rgba(0,0,0,0.4)', borderRadius: '4px' }}
                        value={aiTone}
                        onChange={(e) => setAiTone(e.target.value)}
                      >
                        <option value="metrics">Metrics-focused</option>
                        <option value="customer">Customer-centric</option>
                        <option value="bold">Short & Bold</option>
                      </select>
                      <button 
                        type="button" 
                        className="ai-helper-btn" 
                        onClick={handleGenerateCoverLetter}
                        disabled={generatingAi}
                      >
                        {generatingAi ? 'Writing...' : 'Generate draft'}
                      </button>
                    </div>
                  </div>
                  <textarea 
                    className="form-textarea" 
                    placeholder="Introduce yourself to the hiring team..."
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    style={{ minHeight: '130px', fontSize: '0.85rem' }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                  <button type="button" className="btn-secondary" onClick={() => setShowApplyModal(false)}>Cancel</button>
                  <button type="submit" className="apply-btn" style={{ padding: '0.65rem 1.5rem', flex: 'none' }}>Submit Application</button>
                </div>
              </form>
            ) : (
              <div className="success-screen">
                <div className="success-icon-wrapper">
                  <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Application Submitted!</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0.5rem 0 1.5rem 0' }}>
                  Your details and resume have been successfully forwarded to the recruiting team at <strong>{job.company}</strong>. Keep an eye on your inbox!
                </p>
                <button className="apply-btn" onClick={handleResetApplication} style={{ padding: '0.65rem 2rem', display: 'inline-block', width: 'auto' }}>
                  Back to Board
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
