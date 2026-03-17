import React, { useState } from 'react';
import { CheckCircle2, Circle, ExternalLink, Code } from 'lucide-react';

export default function DSAPrep() {
  const [completeCount, setCompleteCount] = useState(0);

  const sheets = [
    {
      topic: 'Arrays',
      problems: [
        { name: 'Two Sum', difficulty: 'Easy', link: '#' },
        { name: 'Maximum Subarray', difficulty: 'Medium', link: '#' },
        { name: 'Merge Sorted Array', difficulty: 'Easy', link: '#' },
        { name: 'Kth Largest Element', difficulty: 'Medium', link: '#' }
      ]
    },
    {
      topic: 'Strings',
      problems: [
        { name: 'Valid Palindrome', difficulty: 'Easy', link: '#' },
        { name: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', link: '#' },
        { name: 'Group Anagrams', difficulty: 'Medium', link: '#' }
      ]
    },
    {
      topic: 'Dynamic Programming',
      problems: [
        { name: 'Climbing Stairs', difficulty: 'Easy', link: '#' },
        { name: 'Coin Change', difficulty: 'Medium', link: '#' },
        { name: 'Longest Common Subsequence', difficulty: 'Medium', link: '#' },
        { name: 'Edit Distance', difficulty: 'Hard', link: '#' }
      ]
    }
  ];

  return (
    <div className="section-spacing" style={{ paddingTop: '120px' }}>
      <div className="container">
        <header style={{ marginBottom: '60px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '20px' }}>
            <h1 style={{ fontSize: '3rem' }}>DSA <span className="gradient-text">Mastery Sheet</span></h1>
            <div className="glass-card" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Progress:</span>
              <div style={{ width: '200px', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '35%', height: '100%', background: 'var(--gradient-1)' }} />
              </div>
              <span style={{ fontWeight: 'bold' }}>35%</span>
            </div>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>Curated list of problems to clear any technical interview.</p>
        </header>

        {sheets.map((section, sIdx) => (
          <div key={sIdx} style={{ marginBottom: '40px' }}>
            <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Code color="var(--primary)" /> {section.topic}
            </h2>
            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '20px' }}>Status</th>
                    <th style={{ padding: '20px' }}>Problem Name</th>
                    <th style={{ padding: '20px' }}>Difficulty</th>
                    <th style={{ padding: '20px' }}>Solution</th>
                    <th style={{ padding: '20px' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {section.problems.map((prob, pIdx) => (
                    <tr key={pIdx} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }} className="table-row">
                      <td style={{ padding: '20px' }}>
                        <Circle size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
                      </td>
                      <td style={{ padding: '20px', fontWeight: '500' }}>{prob.name}</td>
                      <td style={{ padding: '20px' }}>
                        <span style={{ 
                          padding: '4px 10px', 
                          borderRadius: '6px', 
                          fontSize: '0.8rem', 
                          background: prob.difficulty === 'Easy' ? 'rgba(16, 185, 129, 0.1)' : prob.difficulty === 'Medium' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                          color: prob.difficulty === 'Easy' ? '#10b981' : prob.difficulty === 'Medium' ? '#f59e0b' : '#ef4444'
                        }}>
                          {prob.difficulty}
                        </span>
                      </td>
                      <td style={{ padding: '20px' }}>
                        <button style={{ background: 'none', color: 'var(--primary)', textDecoration: 'underline' }}>View Code</button>
                      </td>
                      <td style={{ padding: '20px' }}>
                        <a href={prob.link} style={{ color: 'var(--text-muted)' }}><ExternalLink size={18} /></a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .table-row:hover { background: rgba(255,255,255,0.01); }
      `}</style>
    </div>
  );
}
