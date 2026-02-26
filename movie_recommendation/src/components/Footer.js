import React from 'react';

const Footer = ({ styles }) => {
  return (
    <div style={{ width: '100%' }}>
      <footer style={styles.footer}>
        © 2025 Movie Recommendation. Designed with ❤️ by{' '}
        <button
          style={styles.footerBtn}
          onClick={() => window.location.href = 'https://example.com'}
        >
          SK
        </button>.
      </footer>
    </div>
  );
};

export default Footer;