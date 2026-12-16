
import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  }

  return (
    <main className="contact-page">
      <section className="contact-page__intro">
        <p>GET IN TOUCH</p>
        <h1>Let's start a conversation.</h1>
        <span>
          Have a question, suggestion, or need help?
          We'd be happy to hear from you.
        </span>
      </section>

      <section className="contact-page__content">
        <aside className="contact-page__info">
          <h2>We'd love to hear from you.</h2>

          <p>
            Whether you're looking for your next opportunity
            or searching for the right talent, we're here to help.
          </p>

          <div>
            <span>Email</span>
            <strong>support@hirehub.com</strong>
          </div>

          <div>
            <span>For candidates</span>
            <strong>Questions about finding jobs</strong>
          </div>

          <div>
            <span>For employers</span>
            <strong>Questions about hiring</strong>
          </div>
        </aside>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <h2>Send us a message</h2>

          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="What is this about?"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Send message ↗</button>

          {submitted && (
            <p className="contact-form__success">
              Your message has been submitted successfully!
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default Contact;
