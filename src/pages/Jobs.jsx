import React, { useState } from 'react';
import { Search, MapPin, DollarSign, Filter, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Jobs() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const jobs = [
    { title: 'Senior Frontend Developer', company: 'Google', location: 'Mountain View, CA', salary: '$150k - $220k', type: 'Full-time', logo: 'G' },
    { title: 'Product Designer', company: 'Airbnb', location: 'Remote', salary: '$120k - $180k', type: 'Remote', logo: 'A' },
    { title: 'Backend Engineer (Node.js)', company: 'Netflix', location: 'Los Gatos, CA', salary: '$160k - $240k', type: 'Full-time', logo: 'N' },
    { title: 'Data Scientist', company: 'Meta', location: 'Menlo Park, CA', salary: '$140k - $210k', type: 'Hybrid', logo: 'M' },
    { title: 'UX Researcher', company: 'Microsoft', location: 'Redmond, WA', salary: '$110k - $160k', type: 'Full-time', logo: 'M' },
    { title: 'DevOps Specialist', company: 'Amazon', location: 'Seattle, WA', salary: '$130k - $190k', type: 'Full-time', logo: 'A' },
  ];

  return (
    <div className="section-spacing" style={{ paddingTop: '120px' }}>
      <div className="container">
        <header style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>Find Your <span className="gradient-text">Next Career</span></h1>
          <p style={{ color: 'var(--text-muted)' }}>Explore opportunities from top tech companies worldwide.</p>
        </header>

        {/* Search Bar */}
        <div className="glass-card" style={{ padding: '24px', marginBottom: '40px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, position: 'relative', minWidth: '300px' }}>
            <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
            <input 
              type="text" 
              placeholder="Search jobs, companies, skills..." 
              style={{ 
                width: '100%', 
                padding: '16px 16px 16px 48px', 
                background: 'rgba(255,255,255,0.05)', 
                border: '1px solid var(--border)', 
                borderRadius: '12px',
                color: 'white',
                outline: 'none'
              }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-primary" style={{ padding: '0 32px' }}>Search Jobs</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '32px' }}>
          {/* Sidebar Filters */}
          <aside className="hidden lg-block">
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Filter size={18} /> Filters
              </h3>
              
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '0.9rem', marginBottom: '12px', color: 'var(--text-muted)' }}>Job Type</h4>
                {['Full-time', 'Part-time', 'Remote', 'Contract', 'Internship'].map(type => (
                  <label key={type} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', fontSize: '0.95rem', cursor: 'pointer' }}>
                    <input type="checkbox" style={{ accentColor: 'var(--primary)' }} /> {type}
                  </label>
                ))}
              </div>

              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '0.9rem', marginBottom: '12px', color: 'var(--text-muted)' }}>Salary Range</h4>
                <input type="range" style={{ width: '100%' }} />
              </div>
            </div>
          </aside>

          {/* Job List */}
          <main style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {jobs.map((job, i) => (
              <motion.div 
                key={i} 
                className="glass-card" 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                  <div style={{ 
                    width: '56px', 
                    height: '56px', 
                    borderRadius: '12px', 
                    background: 'var(--gradient-1)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: 'white'
                  }}>
                    {job.logo}
                  </div>
                  <div>
                    <h3 style={{ marginBottom: '4px' }}>{job.title}</h3>
                    <div style={{ display: 'flex', gap: '16px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Building2 size={14} /> {job.company}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} /> {job.location}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><DollarSign size={14} /> {job.salary}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                  <span className="badge badge-purple">{job.type}</span>
                  <button className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>Apply Now</button>
                </div>
              </motion.div>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
