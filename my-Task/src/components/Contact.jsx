import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      <p className="contact-description">
        Want to chat? Send me an E-mail through this button and I'll respond whenever I can
      </p>
      <a href="https://mail.google.com/mail/u/0/?pli=1#inbox?compose=new" className="contact-button">Contact me</a>
    </section>
  );
}

export default Contact;