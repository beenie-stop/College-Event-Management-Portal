import React from 'react';

export default function Footer() {
  const styles = {
    footer: {
      background: "#1a237e",
      color: "white",
      textAlign: "center",
      padding: "40px 20px",
      
      width:"96vw"
    },
    content: {
      marginBottom: "20px",
    },
    heading: {
      fontSize: "1.5rem",
      marginBottom: "10px",
    },
    paragraph: {
      maxWidth: "600px",
      margin: "0 auto 20px auto",
      fontSize: "1rem",
      lineHeight: "1.6",
    },
  
   
    bottom: {
      marginTop: "20px",
      fontSize: "0.9rem",
      opacity: "0.8",
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.content}>
        <h2 style={styles.heading}>🎓 College Event Management System</h2>
        <p style={styles.paragraph}>
          Simplifying campus events by bringing students and administrators 
          together on one platform.
        </p>
      </div>

     

      <div style={styles.bottom}>
        <p>© {new Date().getFullYear()} College Event Management System. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
