import React, { useState, useEffect, useMemo } from 'react';
import { initialJobs } from './mockJobs';
import JobList from './components/JobList';
import JobDetailDrawer from './components/JobDetailDrawer';
import PostJobWizard from './components/PostJobWizard';
import PMToolkit from './components/PMToolkit';

export default function App() {
  const [activeTab, setActiveTab] = useState('explore'); // 'explore' | 'saved' | 'toolkit'
  const [jobs, setJobs] = useState(() => {
    const local = localStorage.getItem('pm_hub_jobs');
    return local ? JSON.parse(local) : initialJobs;
  });

  const [savedJobIds, setSavedJobIds] = useState(() => {
    const local = localStorage.getItem('pm_hub_saved_ids');
    return local ? JSON.parse(local) : [];
  });

  const [selectedJob, setSelectedJob] = useState(null);
  const [showWizard, setShowWizard] = useState(false);

  // Synchronize jobs state with localStorage
  useEffect(() => {
    localStorage.setItem('pm_hub_jobs', JSON.stringify(jobs));
  }, [jobs]);

  // Synchronize saved/bookmarked job IDs
  useEffect(() => {
    localStorage.setItem('pm_hub_saved_ids', JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  const handleToggleSaveJob = (id) => {
    if (savedJobIds.includes(id)) {
      setSavedJobIds(savedJobIds.filter(savedId => savedId !== id));
    } else {
      setSavedJobIds([...savedJobIds, id]);
    }
  };

  const handleAddJob = (newJob) => {
    setJobs([newJob, ...jobs]);
  };

  // Compute stats based on current jobs
  const stats = useMemo(() => {
    const total = jobs.length;
    const avgSalary = Math.round(
      jobs.reduce((acc, job) => acc + (job.salaryMin + job.salaryMax) / 2, 0) / total
    );
    const companies = new Set(jobs.map(j => j.company)).size;

    return { total, avgSalary, companies };
  }, [jobs]);

  return (
    <div className="app-container">
      {/* Dynamic Background Orbs */}
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>

      {/* Navigation Header */}
      <nav className="navbar">
        <a href="/" className="logo-container" onClick={(e) => { e.preventDefault(); setActiveTab('explore'); }}>
          <div className="logo-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
            </svg>
          </div>
          <span>PM-Hub</span>
        </a>

        <div className="nav-links">
          <button 
            className={`nav-btn ${activeTab === 'explore' ? 'active' : ''}`}
            onClick={() => { setActiveTab('explore'); setShowWizard(false); }}
          >
            Explore Jobs
          </button>
          <button 
            className={`nav-btn ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => { setActiveTab('saved'); setShowWizard(false); }}
          >
            Saved Jobs ({savedJobIds.length})
          </button>
          <button 
            className={`nav-btn ${activeTab === 'toolkit' ? 'active' : ''}`}
            onClick={() => { setActiveTab('toolkit'); setShowWizard(false); }}
          >
            PM Career Toolkit
          </button>
        </div>

        <button className="post-job-btn" onClick={() => setShowWizard(true)}>
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M12 4v16m8-8H4" />
          </svg>
          Post a Job
        </button>
      </nav>

      {/* App Body Content */}
      <main className="main-content">
        {showWizard ? (
          <PostJobWizard 
            onSubmitJob={handleAddJob}
            onClose={() => setShowWizard(false)}
          />
        ) : (
          <>
            {/* Header statistics section */}
            {activeTab !== 'toolkit' && (
              <header className="hero">
                <h1>
                  Find & Land Your Next <br />
                  <span>Product Manager</span> Role
                </h1>
                <p>
                  The leading job board for Product Managers, Technical PMs, Growth PMs, and Product Leaders. Refined searches, direct lines to hiring teams.
                </p>

                <div className="hero-stats">
                  <div className="stat-item">
                    <span className="stat-val">{stats.total}</span>
                    <span className="stat-label">Active Jobs</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-val">${(stats.avgSalary / 1000).toFixed(0)}k</span>
                    <span className="stat-label">Avg PM Salary</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-val">{stats.companies}</span>
                    <span className="stat-label">Companies</span>
                  </div>
                </div>
              </header>
            )}

            {activeTab === 'toolkit' && (
              <header className="hero" style={{ padding: '3rem 5% 2rem 5%' }}>
                <h1>
                  PM Career <span>Toolkit</span>
                </h1>
                <p>
                  Accelerate your hiring preparation. Analyze resume compatibility, practice core framework case questions, and compare local salary metrics.
                </p>
              </header>
            )}

            {/* Content Switcher */}
            {activeTab === 'explore' && (
              <JobList 
                jobs={jobs} 
                onSelectJob={setSelectedJob}
                savedJobIds={savedJobIds}
                onToggleSaveJob={handleToggleSaveJob}
                activeTab="explore"
              />
            )}

            {activeTab === 'saved' && (
              <JobList 
                jobs={jobs} 
                onSelectJob={setSelectedJob}
                savedJobIds={savedJobIds}
                onToggleSaveJob={handleToggleSaveJob}
                activeTab="saved"
              />
            )}

            {activeTab === 'toolkit' && <PMToolkit />}
          </>
        )}
      </main>

      {/* Slide-out Job Details Panel */}
      <JobDetailDrawer 
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
      />

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-dark)', fontSize: '0.85rem', borderTop: '1px solid var(--border-color)', zIndex: 1, position: 'relative' }}>
        &copy; {new Date().getFullYear()} PM-Hub. Made with high fidelity for Product Managers.
      </footer>
    </div>
  );
}
