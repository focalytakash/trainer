import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      padding: '20px',
    },
    buttonsWrapper: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      alignItems: 'center',
      width: '100%',
      maxWidth: '400px',
    },
    button: {
      display: 'inline-block',
      width: '100%',
      padding: '15px 30px',
      fontSize: '18px',
      fontWeight: '600',
      textAlign: 'center',
      textDecoration: 'none',
      color: '#ffffff',
      backgroundColor: '#007bff',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 6px rgba(0, 123, 255, 0.2)',
    },
    buttonHover: {
      backgroundColor: '#0056b3',
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 12px rgba(0, 123, 255, 0.3)',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.buttonsWrapper}>
        <Link 
          to="/trainer/login" 
          style={styles.button}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#0056b3';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 12px rgba(0, 123, 255, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#007bff';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 6px rgba(0, 123, 255, 0.2)';
          }}
        >
          Login as Trainer
        </Link>
        <Link 
          to="/institute/login" 
          style={styles.button}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#0056b3';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 12px rgba(0, 123, 255, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#007bff';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 6px rgba(0, 123, 255, 0.2)';
          }}
        >
          Login as Institute
        </Link>
      </div>
    </div>
  );
};

export default HomePage;

