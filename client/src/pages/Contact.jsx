import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

// Contact: shows my contact details and a form that captures the visitor's
// information, then redirects to the Home page on submit
export default function Contact() {
  const navigate = useNavigate();

  // Holds the current value of every form field
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");

  // Updates the matching field as the user types (matched by each input's name)
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  }

  // Sends the form data to the API, then redirects the user to the Home page
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstname: formData.firstName,
          lastname: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      await response.json();
      navigate("/");
    } catch (err) {
      console.error("Error saving contact:", err);
      setError("Sorry, your message could not be sent. Please try again.");
    }
  }

  return (
    <section className="page-shell contact-grid">
      <div>
        <p className="eyebrow">Contact me</p>
        <h1>Let&apos;s start a conversation.</h1>
        <p className="lead">
          Have a project, opportunity, or question? Send a message and
          I&apos;ll get back to you.
        </p>
        <p>
          <strong>Email</strong>
          <br />
          rislam54@my.centennialcollege.ca
        </p>
        <p>
          <strong>Location</strong>
          <br />
          Toronto, Ontario
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="firstName">First name</label>
        <input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />

        <label htmlFor="lastName">Last name</label>
        <input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />

        <label htmlFor="phone">Phone number</label>
        <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />

        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" value={formData.message} onChange={handleChange} required />

        {error && <p role="alert">{error}</p>}

        <button className="button" type="submit">
          Send message
        </button>
      </form>
    </section>
  );
}