import React from "react"; 
import { useState } from "react";
import { toast } from "react-toastify"; 
import { contactErrorMessage, resolveContactEndpoint, sendContactForm } from "./lib/contactApi.js";

// Where the form is sent: /contact.php on this site unless VITE_CONTACT_API_URL says otherwise.
// Setting VITE_CONTACT_API_URL to nothing switches the form off (see README).
const CONTACT_API_URL = resolveContactEndpoint(import.meta.env.VITE_CONTACT_API_URL);

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "", 
    message: "",
    website: "", // hidden trap field: people never fill it in, bots often do
  }); 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendContactForm(CONTACT_API_URL, form);
      toast.success("Message sent successfully!");
      setForm({ name: "", email: "", message: "", website: "" }); // Clear form
    } catch (err) {
      console.error("Contact form failed", err);
      toast.error(contactErrorMessage(err));
    }
  };
  return (
    <div className="container mx-auto p-6" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 className="text-3xl font-bold text-center mb-8" style={{ color: '#006b40' }}>Care to commission? Contact the Faerie Congress!</h2>
      {!CONTACT_API_URL ? (
        <div className="hub-panel">
          <p>The contact form is not connected yet. Please check back soon.</p>
        </div>
      ) : (
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Hidden trap field for spam bots. Real visitors never see or fill it in. */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}>
          <label>
            Leave this field empty
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={handleChange}
            />
          </label>
        </div>
        {/* Name Input */}
        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          required
          style={{
            padding: '12px 15px',
            borderRadius: '12px', // More rounded edges
            border: '1px solid #e5e7eb',
            fontSize: '1rem'
          }}
        />
        {/* Email Input */}
        <input
          type="email"
          name="email"
          placeholder="Your email"
          value={form.email}
          onChange={handleChange}
          required
          style={{
            padding: '12px 15px',
            borderRadius: '12px', // More rounded edges
            border: '1px solid #e5e7eb',
            fontSize: '1rem'
          }}
        />
        {/* Message Textarea */}
        <textarea
          name="message"
          placeholder="Your message"
          value={form.message}
          onChange={handleChange}
          required
          style={{
            padding: '12px 15px',
            borderRadius: '12px', // More rounded edges
            border: '1px solid #e5e7eb',
            fontSize: '1rem',
            minHeight: '150px'
          }}
        />
        {/* Button with space created by the gap in the form container */}
        <button 
          type="submit"
          className="bg-purple-600 text-white hover:bg-purple-700 transition duration-200"
          style={{ 
            padding: '12px', 
            borderRadius: '12px', 
            fontWeight: '600',
            marginTop: '10px', // Extra space specifically for the button
            cursor: 'pointer'
          }}
        >
          Send Message
        </button>
        <h3>Please check your Spam folder for responses.</h3>
      </form>
      )}
    </div>
  );
}
