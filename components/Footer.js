import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container-fluid ">
        <div className="text-center p-sm-2">
          © 2024 My Next.js App
        </div>
      </div>

      <style jsx>{`
        footer.footer {
        text: black;
          bottom: 0;       /* Align it to the bottom */
          left: 0;         /* Align it to the left */
          right: 0;        /* Align it to the right */
          background-color: darkgrey;
          text-align: center;
          padding: 10px 0;
          height: 60px;    /* Set a height for the footer */
          z-index: 1000;   /* Ensure it appears above other content */
        }
      `}</style>
    </footer>
  );
};

export default Footer;
