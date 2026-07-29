import Layout from '../components/Layout';
import Image from 'next/image';

export default function Home() {
  return (
    <Layout>
      <h1>Welcome to My Portfolio</h1>
      <p>I am a passionate web developer building modern applications.</p>
      <div style={{ marginTop: '20px' }}>
        <Image 
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80" 
          alt="Profile" 
          width={400} 
          height={400} 
          style={{ borderRadius: '50%' }}
        />
      </div>
    </Layout>
  );
}
