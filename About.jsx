import React from "react";
import "./About.css"; // make sure to create this file

const About = () => {
  return (
    <div className="about-container">
      <h1 className="about-title">About Sketchmee</h1>

      <p className="about-text">
        <strong>Sketchmee</strong> is a next-generation art platform that connects passionate artists 
        with people who appreciate creativity and personalization. Our flagship 
        <strong> A J O S</strong> series blends artistic craftsmanship with 
        digital innovation, allowing customers to commission and own handmade or digital 
        artworks that express their emotions, memories, and stories.
      </p>

      <h2 className="about-heading">Our Mission</h2>
      <p className="about-text">
        At Sketchmee, our mission is to empower artists and democratize access to personalized art. 
        We aim to make custom paintings affordable, accessible, and meaningful — 
        while ensuring every artist receives fair recognition and reward for their creativity.
      </p>

      <h2 className="about-heading">What We Offer</h2>
      <ul className="about-list">
        <li><strong>Custom Artworks:</strong> Personalized portraits, pets, abstracts, and more.</li>
        <li><strong>Artist Empowerment:</strong> Artists earn a fair share of every order.</li>
        <li><strong>A J O S Series:</strong> An exclusive collection exploring emotion and identity through art.</li>
        <li><strong>Secure Process:</strong> Transparent transactions and safe packaging.</li>
        <li><strong>Quality Assurance:</strong> Each painting is reviewed before shipment.</li>
      </ul>

      <h2 className="about-heading">The Sketchmee Promise</h2>
      <p className="about-text">
        Whether you’re an art collector or an independent artist, Sketchmee provides a trusted, 
        artist-first ecosystem. We envision a world where technology enhances creativity rather than replaces it.
      </p>

      <div className="why-choose">
        <h3>Why Choose Sketchmee?</h3>
        <ul>
          <li>Personalized art made just for you</li>
          <li>Empowered artist community</li>
          <li>Global delivery with secure packaging</li>
          <li>Transparent process and easy communication</li>
        </ul>
      </div>

      <div className="cta-section">
        <h2>Join the Art Revolution</h2>
        <p>
          Whether you’re here to discover, create, or own art — Sketchmee welcomes you to 
          a world where imagination meets craftsmanship.
        </p>
        <a href="/contact" className="cta-button">Get in Touch</a>
      </div>
    </div>
  );
};

export default About;