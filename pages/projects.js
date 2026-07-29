import Layout from '../components/Layout';
import Image from 'next/image';

export default function Projects() {
  const projects = [
    { title: "React Router App", desc: "A routing app built with React." },
    { title: "Redux Task Manager", desc: "A global state management app." },
    { title: "TypeScript Fundamentals", desc: "Object-oriented code converted to TS." }
  ];

  return (
    <Layout>
      <h1>My Projects</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {projects.map((p, idx) => (
          <div key={idx} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', width: '250px' }}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
