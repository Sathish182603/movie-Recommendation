import React from 'react';

const Hero = ({ fullname, styles }) => {
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      <div className="hero" style={styles.section}>
        <h1 style={styles.heroH1}>Welcome, {fullname}!</h1>
        <p style={styles.heroP}>Discover your  favorite movie with us.</p>
      </div>
    </div>
  );
};

export default Hero;