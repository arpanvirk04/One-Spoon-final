/*import React from 'react';
import '../styles/AboutUs.css'; // Import the AboutUs.css file

function AboutUs() {
    return (
        <div className="about-us">
            <h1>About Us</h1>
            <p>
                Our Story: From Code to Cuisine, With a Dash of Fun!
                <br></br>
                <br></br>
                Welcome to One Spoon, where our journey from computer screens to culinary scenes has been nothing short of an adventure! Meet Arpandeep Kaur and Diya Davis—two classmates who bonded over more than just coding challenges. Our friendship started in a computer class, but it was our shared love for good food that truly clicked.
                <br></br>
                <br></br>
                Picture this: two tech enthusiasts sitting side by side, debating the merits of the latest programming languages while daydreaming about the perfect chocolate chip cookie. That’s where it all began. We realized that while we might not be best friends, we both had a knack for turning ordinary meals into extraordinary experiences.
                <br></br>
                <br></br>
                One Spoon is our way of mixing up a bit of tech with a whole lot of taste. We’ve combined our passion for cooking and our tech skills to create a website that makes finding and enjoying recipes as easy as pie (and just as fun!).
                <br></br>
                <br></br>
                Join us on this delicious journey as we share our favorite recipes, quirky kitchen tips, and a sprinkle of humor. We promise to make your cooking experience just as enjoyable as our coding adventures.
                <br></br>
                <br></br>
                Thanks for stopping by—let’s cook up some fun!
    );
}

export default AboutUs;*/

// src/components/AboutUs.js
// src/components/AboutUs.js
import React from 'react';
import '../styles/AboutUs.css';
import arpanImage from '../components/assets/arpanEmoji.jpg'; // Ensure correct file name and path
import diyaImage from '../components/assets/diyaEmoji.png';  // Ensure correct file name and path
import Footer from '../components/Footer';

const AboutUs = () => {
  return (
    <div className="about-us-container">
      <header className="about-us-header">
        <h1>About Us</h1>
        <p>Meet the team behind One Spoon</p>
      </header>
      
      <section className="team-section">
        <div className="team-member">
          <img src={arpanImage} alt="Arpandeep Kaur" className="team-image" />
          <div className="team-info">
            <h2>Arpandeep Kaur</h2>
            <p>Founder & Chief Developer</p>
            <p>Arpandeep is a passionate developer with a focus on creating intuitive and engaging web applications. With experience in various technologies, she leads the development of One Spoon with a vision to make recipe exploration enjoyable and easy.</p>
          </div>
        </div>
        
        <div className="team-member">
          <img src={diyaImage} alt="Diya Sharma" className="team-image" />
          <div className="team-info">
            <h2>Diya Davis</h2>
            <p>Co-Founder & UI/UX Designer</p>
            <p>Diya specializes in user interface and user experience design. She ensures that One Spoon’s platform is user-friendly and visually appealing, bringing creative and innovative design solutions to the team.</p>
          </div>
        </div>
      </section>
      <br>
      </br>
      <br>
      </br>
      <Footer />
    </div>
  );
};

export default AboutUs;