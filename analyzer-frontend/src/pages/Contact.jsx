import React from "react";

const Contact = () => (
  <section className="container" style={{ padding: '80px 0' }}>
    <h1>Contact</h1>
    <p style={{ color: 'var(--gray)', maxWidth: 800 }}>Have a question or feedback? Send us a message.</p>
    <form style={{ maxWidth: 600 }} onSubmit={(e) => e.preventDefault()}>
      <div style={{ marginBottom: 16 }}>
        <label>Name</label>
        <input type="text" style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid var(--surface-border)', background: 'var(--surface)', color: 'inherit' }} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>Email</label>
        <input type="email" style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid var(--surface-border)', background: 'var(--surface)', color: 'inherit' }} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>Message</label>
        <textarea rows={5} style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid var(--surface-border)', background: 'var(--surface)', color: 'inherit' }} />
      </div>
      <button className="cta-button" type="submit">Send</button>
    </form>
  </section>
);

export default Contact;
