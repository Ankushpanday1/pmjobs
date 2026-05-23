import React, { useState, useMemo } from 'react';

export default function JobList({ jobs, onSelectJob, savedJobIds, onToggleSaveJob, activeTab }) {
  const [search, setSearch] = useState('');
  const [selectedExp, setSelectedExp] = useState([]);
  const [selectedModes, setSelectedModes] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [minSalary, setMinSalary] = useState(0);

  const experienceLevels = ["APM", "PM", "Senior PM", "Lead / Principal", "Director", "VP / CPO"];
  const workModes = ["Remote", "Hybrid", "On-site"];
  const jobTypes = ["Full-time", "Contract", "Part-time"];

  const handleCheckboxChange = (value, list, setList) => {
    if (list.includes(value)) {
      setList(list.filter(item => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  const handleClearFilters = () => {
    setSearch('');
    setSelectedExp([]);
    setSelectedModes([]);
    setSelectedTypes([]);
    setMinSalary(0);
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      // If we are on the "saved" tab, filter strictly by savedJobIds
      if (activeTab === 'saved' && !savedJobIds.includes(job.id)) {
        return false;
      }

      // Search Query filter
      const matchesSearch = 
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));

      // Experience Level filter
      const matchesExp = selectedExp.length === 0 || selectedExp.includes(job.experience);

      // Work Mode filter
      const matchesMode = selectedModes.length === 0 || selectedModes.includes(job.workMode);

      // Job Type filter
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.jobType);

      // Minimum Salary filter
      const matchesSalary = job.salaryMax >= minSalary;

      return matchesSearch && matchesExp && matchesMode && matchesType && matchesSalary;
    });
  }, [jobs, search, selectedExp, selectedModes, selectedTypes, minSalary, savedJobIds, activeTab]);

  return (
    <div className="dashboard-grid">
      {/* Sidebar Filter Panel */}
      <aside className="filter-panel">
        <div className="filter-section">
          <label className="filter-title">Search Jobs</label>
          <div className="search-input-wrapper">
            <svg className="search-icon" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input 
              type="text" 
              className="search-input" 
              placeholder="Title, company, keywords..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="filter-section">
          <label className="filter-title">Experience Level</label>
          <div className="checkbox-group">
            {experienceLevels.map(exp => (
              <label key={exp} className="checkbox-label">
                <input 
                  type="checkbox"
                  checked={selectedExp.includes(exp)}
                  onChange={() => handleCheckboxChange(exp, selectedExp, setSelectedExp)}
                />
                {exp}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <label className="filter-title">Work Mode</label>
          <div className="checkbox-group">
            {workModes.map(mode => (
              <label key={mode} className="checkbox-label">
                <input 
                  type="checkbox"
                  checked={selectedModes.includes(mode)}
                  onChange={() => handleCheckboxChange(mode, selectedModes, setSelectedModes)}
                />
                {mode}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <label className="filter-title">Job Type</label>
          <div className="checkbox-group">
            {jobTypes.map(type => (
              <label key={type} className="checkbox-label">
                <input 
                  type="checkbox"
                  checked={selectedTypes.includes(type)}
                  onChange={() => handleCheckboxChange(type, selectedTypes, setSelectedTypes)}
                />
                {type}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <label className="filter-title">Min Salary (USD / Yr)</label>
          <div className="slider-wrapper">
            <input 
              type="range" 
              min="0" 
              max="250000" 
              step="10000"
              value={minSalary}
              className="range-slider"
              onChange={(e) => setMinSalary(Number(e.target.value))}
            />
            <div className="slider-labels">
              <span>$0</span>
              <span>${(minSalary / 1000).toFixed(0)}k+</span>
              <span>$250k</span>
            </div>
          </div>
        </div>

        <button className="clear-btn" onClick={handleClearFilters}>
          Clear All Filters
        </button>
      </aside>

      {/* Main Job Listing Container */}
      <section className="job-list-content">
        <div className="job-list-header">
          <div className="job-count">
            Showing <span>{filteredJobs.length}</span> Product Management role{filteredJobs.length !== 1 ? 's' : ''}
          </div>
        </div>

        {filteredJobs.length > 0 ? (
          <div className="job-cards-container">
            {filteredJobs.map((job) => {
              const isSaved = savedJobIds.includes(job.id);
              return (
                <div 
                  key={job.id} 
                  className={`job-card ${job.featured ? 'featured' : ''}`}
                  onClick={() => onSelectJob(job)}
                >
                  <div className="job-card-main">
                    <div 
                      className="company-logo-bubble" 
                      style={{ backgroundColor: job.logoColor || 'hsl(220, 20%, 35%)' }}
                    >
                      {job.logoText || job.company.substring(0, 2)}
                    </div>
                    <div className="job-card-details">
                      <h3 className="job-card-title">{job.title}</h3>
                      <div className="job-card-company">
                        {job.company}
                        <span className="job-tagline">• {job.tagline}</span>
                      </div>
                      
                      <div className="job-meta-row">
                        <span className="job-meta-item">
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          {job.location} ({job.workMode})
                        </span>
                        <span className="job-meta-item">
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                            <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                          </svg>
                          {job.experience}
                        </span>
                        <span className="job-meta-item">
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                          </svg>
                          {job.jobType}
                        </span>
                      </div>

                      <div className="job-tags-row">
                        {job.featured && <span className="tag-badge featured-tag">Featured</span>}
                        {job.tags.slice(0, 4).map(tag => (
                          <span key={tag} className="tag-badge">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="job-card-right">
                    <button 
                      className={`bookmark-icon-btn ${isSaved ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation(); // Avoid opening drawer
                        onToggleSaveJob(job.id);
                      }}
                      title={isSaved ? "Remove from saved" : "Bookmark this job"}
                    >
                      <svg width="20" height="20" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
                      </svg>
                    </button>
                    <div>
                      <div className="job-salary-badge">
                        ${(job.salaryMin / 1000).toFixed(0)}k - ${(job.salaryMax / 1000).toFixed(0)}k
                      </div>
                      <div className="job-posted-time">{job.postedAt}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="no-jobs-fallback">
            <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h3>No jobs match your criteria</h3>
            <p>Try searching for a different keyword or resetting your filters.</p>
            <button className="clear-btn" style={{ maxWidth: '150px', margin: '1rem auto 0 auto' }} onClick={handleClearFilters}>
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
