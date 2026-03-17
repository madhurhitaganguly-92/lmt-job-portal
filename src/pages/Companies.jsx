import React from 'react';
import { motion } from 'framer-motion';
import { Info, Target, Layout, CheckCircle2 } from 'lucide-react';

export default function Companies() {
  const companies = [
    {
      name: 'Google',
      pattern: '5 Rounds (Online Test + 4 Technical Interviews)',
      syllabus: 'DSA, System Design, Googliness',
      eligibility: '7.5+ CGPA, No Active Backlogs',
      color: '#4285F4'
    },
    {
      name: 'Amazon',
      pattern: '4 Rounds (OA + 3 Virtual Onsite)',
      syllabus: 'DSA, Leadership Principles (Crucial)',
      eligibility: '6.5+ CGPA, B.Tech/M.Tech',
      color: '#FF9900'
    },
    {
      name: 'Microsoft',
      pattern: '4 Rounds (OA + 3 Tech Interviews)',
      syllabus: 'OS, Networking, DSA, Projects',
      eligibility: '7.0+ CGPA',
      color: '#00A4EF'
    },
    {
      name: 'TCS Digital',
      pattern: '2 Rounds (Advanced OA + Interview)',
      syllabus: 'Advanced Aptitude, Coding, DBMS',
      eligibility: 'Any CGPA, Good coding skills',
      color: '#1B2144'
    }
  ];

  return (
    <div className="section-spacing" style={{ paddingTop: '120px' }}>
      <div className="container">
        <header style={{ marginBottom: '60px' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>Hiring <span className="gradient-text">Insights</span></h1>
          <p style={{ color: 'var(--text-muted)' }}>Get inside details on how top companies recruit their best talent.</p>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {companies.map((company, i) => (
            <motion.div 
              key={i} 
              className="glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ padding: '40px', overflow: 'hidden', position: 'relative' }}
            >
              <div style={{ 
                position: 'absolute', 
                top: 0, 
                right: 0, 
                width: '150px', 
                height: '150px', 
                background: company.color, 
                opacity: 0.05, 
                borderRadius: '0 0 0 100%' 
              }} />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px', flexWrap: 'wrap', gap: '20px' }}>
                <h2 style={{ fontSize: '2rem' }}>{company.name}</h2>
                <span className="badge" style={{ background: `${company.color}22`, color: company.color }}>Top Tier</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
                <div>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'var(--primary)' }}>
                    <Layout size={18} /> Exam Pattern
                  </h4>
                  <p style={{ color: 'var(--text-muted)' }}>{company.pattern}</p>
                </div>
                <div>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'var(--secondary)' }}>
                    <Target size={18} /> Key Syllabus
                  </h4>
                  <p style={{ color: 'var(--text-muted)' }}>{company.syllabus}</p>
                </div>
                <div>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'var(--accent)' }}>
                    <Info size={18} /> Eligibility
                  </h4>
                  <p style={{ color: 'var(--text-muted)' }}>{company.eligibility}</p>
                </div>
              </div>

              <div style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
                <button className="btn-primary" style={{ background: company.color }}>View Full Guide</button>
                <button style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>Mock Test</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
