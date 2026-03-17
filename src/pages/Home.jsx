import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, BookOpen, Building2, Code2, CheckCircle } from 'lucide-react';
import heroImage from '../assets/hero.png';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const features = [
    {
      title: 'Job Portal',
      desc: 'Discover your dream role from thousands of listings.',
      icon: <Briefcase color="#6366f1" size={32} />,
      link: '/jobs'
    },
    {
      title: 'Interview Prep',
      desc: 'Master Aptitude, DSA, Technical and HR rounds.',
      icon: <BookOpen color="#a855f7" size={32} />,
      link: '/prep'
    },
    {
      title: 'Company Insights',
      desc: 'Understand hiring patterns and patterns of top firms.',
      icon: <Building2 color="#ec4899" size={32} />,
      link: '/companies'
    },
    {
      title: 'DSA Sheets',
      desc: 'Topic-wise curated problems for ultimate practice.',
      icon: <Code2 color="#10b981" size={32} />,
      link: '/dsa'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="section-spacing" style={{ paddingTop: '160px' }}>
        <div className="container hero-grid">
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge badge-purple" style={{ marginBottom: '16px', display: 'inline-block' }}>
              Your Career, Accelerated
            </div>
            <h1 style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '24px' }}>
              One Platform to <br />
              <span className="gradient-text">Prepare & Land</span> <br />
              Your Dream Job
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '32px', maxWidth: '500px' }}>
              The ultimate destination for job seekers and tech enthusiasts. From practice sheets to placement opportunities.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                Get Started <ArrowRight size={20} />
              </button>
              <button style={{ 
                background: 'transparent', 
                color: 'white', 
                border: '1px solid var(--border)', 
                padding: '12px 24px' 
              }}>
                Explore Jobs
              </button>
            </div>
          </motion.div>

          <motion.div 
            className="animate-float"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            style={{ position: 'relative' }}
          >
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '100px',
              height: '100px',
              background: 'var(--primary)',
              filter: 'blur(80px)',
              zIndex: -1
            }} />
            <img 
              src={heroImage} 
              alt="Career Growth" 
              style={{ width: '100%', borderRadius: '32px', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }} 
            />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section-spacing">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Everything You Need</h2>
            <p style={{ color: 'var(--text-muted)' }}>From learning to earning, we've got you covered.</p>
          </div>

          <motion.div 
            className="grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
              gap: '24px' 
            }}
          >
            {features.map((f, i) => (
              <motion.div key={i} variants={itemVariants} className="glass-card" style={{ padding: '40px' }}>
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
                  {f.icon}
                </div>
                <h3 style={{ marginBottom: '12px' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{f.desc}</p>
                <button style={{ 
                  background: 'transparent', 
                  color: 'var(--primary)', 
                  fontWeight: '600', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '4px' 
                }}>
                  Learn more <ArrowRight size={16} />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-spacing" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', textAlign: 'center' }}>
          <div>
            <h2 style={{ fontSize: '3rem' }} className="gradient-text">50k+</h2>
            <p style={{ color: 'var(--text-muted)' }}>Job Applications</p>
          </div>
          <div>
            <h2 style={{ fontSize: '3rem' }} className="gradient-text">100+</h2>
            <p style={{ color: 'var(--text-muted)' }}>Practice Sheets</p>
          </div>
          <div>
            <h2 style={{ fontSize: '3rem' }} className="gradient-text">200+</h2>
            <p style={{ color: 'var(--text-muted)' }}>Top Companies</p>
          </div>
          <div>
            <h2 style={{ fontSize: '3rem' }} className="gradient-text">95%</h2>
            <p style={{ color: 'var(--text-muted)' }}>Success Rate</p>
          </div>
        </div>
      </section>
    </div>
  );
}
