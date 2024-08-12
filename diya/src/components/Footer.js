import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faTwitter, faInstagram, faPinterest } from '@fortawesome/free-brands-svg-icons';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-section">
        <h3>Follow Us</h3>
        <ul className="social-media">
          <li><a href="https://www.facebook.com/" aria-label="Facebook"><FontAwesomeIcon icon={faFacebookF} /></a></li>
          <li><a href="https://twitter.com/" aria-label="Twitter"><FontAwesomeIcon icon={faTwitter} /></a></li>
          <li><a href="https://www.instagram.com/" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram} /></a></li>
          <li><a href="https://www.pinterest.com/" aria-label="Pinterest"><FontAwesomeIcon icon={faPinterest} /></a></li>
        </ul>
      </div>
      <div className="footer-bottom">
        <p><a href="#privacy-policy">© 2024 One Spoon. All Rights Reserved<br></br>Privacy Policy</a> | <a href="#terms">Terms</a></p>
      </div>
    </footer>
  );
}

export default Footer;