import Layout from '../components/Layout';

export default function Contact() {
  return (
    <Layout>
      <h1>Contact Me</h1>
      <p>I would love to hear from you!</p>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
        <input type="text" placeholder="Name" style={{ padding: '10px' }} />
        <input type="email" placeholder="Email" style={{ padding: '10px' }} />
        <textarea placeholder="Message" rows={5} style={{ padding: '10px' }}></textarea>
        <button type="submit" style={{ padding: '10px', background: '#333', color: 'white', cursor: 'pointer' }}>Send</button>
      </form>
    </Layout>
  );
}
