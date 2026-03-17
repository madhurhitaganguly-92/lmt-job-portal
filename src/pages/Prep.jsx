import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calculator, Terminal, Users, Cpu, ChevronRight, 
  BookOpen, Code, Lightbulb, FileText, CheckCircle2 
} from 'lucide-react';

export default function Prep() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    {
      id: 'aptitude',
      title: 'Aptitude & Logical',
      icon: <Calculator color="#6366f1" size={32} />,
      desc: 'Quantitative, Logical, and Verbal reasoning.',
      color: '#6366f1',
      notes: [
        { title: 'Number Systems', content: 'Divisibility rules, HCF/LCM, and Remainder theorem basics.' },
        { title: 'Profit & Loss', content: 'Formulas for CP, SP, Profit%, and Discount calculations.' },
        { title: 'Syllogisms', content: 'Venn diagram approach to solve logical statements.' }
      ],
      problems: [
        { q: 'A train 240m long passes a pole in 24s. How long will it take to pass a 650m platform?', a: '89s' },
        { q: 'If 3x + 7 = 22, what is the value of (x + 5)^2?', a: '100' }
      ]
    },
    {
      id: 'dsa',
      title: 'Data Structures & Algos',
      icon: <Terminal color="#a855f7" size={32} />,
      desc: 'Core fundamentals for technical interviews.',
      color: '#a855f7',
      notes: [
        { title: 'Time Complexity', content: 'Big O notation (O(1), O(log n), O(n), O(n²)).' },
        { title: 'LinkedLists vs Arrays', content: 'Memory allocation, insertion/deletion performance.' },
        { title: 'B-Trees', content: 'Self-balancing search trees for database indexing.' }
      ],
      problems: [
        { q: 'Reverse a Linked List in-place.', a: 'Use three pointers: prev, curr, and next.' },
        { q: 'Find the equilibrium index of an array.', a: 'Compare prefix sum with suffix sum.' }
      ]
    },
    {
      id: 'tech',
      title: 'Technical MCQs',
      icon: <Cpu color="#ec4899" size={32} />,
      desc: 'CS Core: OS, DBMS, Networking.',
      color: '#ec4899',
      notes: [
        { title: 'Deadlocks (OS)', content: 'Mutual exclusion, Hold & Wait, No Preemption, Circular Wait.' },
        { title: 'Normalization (DBMS)', content: '1NF, 2NF, 3NF, and BCNF definitions and examples.' },
        { title: 'OSI Model', content: 'Layer 1-7: Physical to Application layer functions.' }
      ],
      problems: [
        { q: 'Difference between TCP and UDP?', a: 'TCP is connection-oriented; UDP is connectionless.' },
        { q: 'What is a Primary Key?', a: 'Unique identifier for a record in a table.' }
      ]
    },
    {
      id: 'hr',
      title: 'HR & Behavioral',
      icon: <Users color="#10b981" size={32} />,
      desc: 'Soft skills and behavioral patterns.',
      color: '#10b981',
      notes: [
        { title: 'STAR Method', content: 'Situation, Task, Action, Result framework for answers.' },
        { title: 'Why this Company?', content: 'Mission, values, and connecting personal goals to company growth.' },
        { title: 'Salary Negotiation', content: 'Research benchmarks and emphasize total value proposition.' }
      ],
      problems: [
        { q: 'Tell me about a time you faced a conflict.', a: 'Focus on resolution and professional growth.' },
        { q: 'What is your greatest weakness?', a: 'Mention a real weakness and how you are improving it.' }
      ]
    }
  ];

  return (
    <div className="section-spacing" style={{ paddingTop: '120px' }}>
      <div className="container">
        <header style={{ marginBottom: '60px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>Master Your <span className="gradient-text">Preparation</span></h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
            Comprehensive notes and practice problems for every round of the technical hiring process.
          </p>
        </header>

        {/* Categories Grid */}
        {!selectedCategory ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            {categories.map((cat) => (
              <motion.div 
                key={cat.id} 
                className="glass-card"
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedCategory(cat)}
                style={{ padding: '32px', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: '16px', 
                  background: 'rgba(255,255,255,0.03)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  marginBottom: '24px' 
                }}>
                  {cat.icon}
                </div>
                <h2 style={{ marginBottom: '12px' }}>{cat.title}</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{cat.desc}</p>
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '8px', color: cat.color, fontWeight: '700' }}>
                  Open Module <ChevronRight size={18} />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <button 
              onClick={() => setSelectedCategory(null)}
              style={{ background: 'transparent', color: 'var(--text-muted)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              ← Back to Categories
            </button>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '40px' }}>
              <div>
                <h2 style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {selectedCategory.icon} {selectedCategory.title} Notes
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {selectedCategory.notes.map((note, idx) => (
                    <div key={idx} className="glass-card" style={{ padding: '24px', background: 'rgba(255,255,255,0.02)' }}>
                      <h3 style={{ marginBottom: '12px', color: selectedCategory.color, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <BookOpen size={18} /> {note.title}
                      </h3>
                      <p style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{note.content}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Code size={24} color={selectedCategory.color} /> Practice Problems
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {selectedCategory.problems.map((prob, idx) => (
                    <div key={idx} className="glass-card" style={{ padding: '24px', borderLeft: `4px solid ${selectedCategory.color}` }}>
                      <p style={{ fontWeight: '600', marginBottom: '12px' }}>Q: {prob.q}</p>
                      <details style={{ cursor: 'pointer' }}>
                        <summary style={{ color: selectedCategory.color, fontSize: '0.9rem', fontWeight: 'bold' }}>Show Solution</summary>
                        <p style={{ marginTop: '12px', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', color: 'var(--text-muted)' }}>
                          {prob.a}
                        </p>
                      </details>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
