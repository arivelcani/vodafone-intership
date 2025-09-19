import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";
import Image from "next/image";

export default function AboutPage() {
  const teamMembers = [
    { name: "Name", role: "CEO" },
    { name: "Name", role: "CTO" },
    { name: "Name", role: "CFO" },
    { name: "Name", role: "COO" },
  ];

  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <div className="hero">
          <h1 className="hero-title">About Vodafone Albania</h1>
          <p className="hero-text">Connecting Albania since 2001</p>
        </div>

        <CardBox>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <section>
              <h2 className="section-title">Our Story</h2>
              <p>Founded in 2001, Vodafone Albania has grown to become one of the country's leading telecommunications providers, serving over 2 million customers.</p>
            </section>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem'
            }}>
              <CardBox>
                <h3>📱 5M+</h3>
                <p>Mobile connections</p>
              </CardBox>
              <CardBox>
                <h3>🏠 500K+</h3>
                <p>Home internet users</p>
              </CardBox>
              <CardBox>
                <h3>👥 1K+</h3>
                <p>Employees nationwide</p>
              </CardBox>
            </div>
          </div>
        </CardBox>

        <CardBox>
          <h2 className="section-title">Our Team</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginTop: '1rem'
          }}>
            {teamMembers.map(({ name, role }) => (
              <div key={role} style={{ textAlign: 'center' }}>
                <div style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  backgroundColor: '#f0f0f0',
                  margin: '0 auto 1rem'
                }} />
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
            ))}
          </div>
        </CardBox>
      </main>
      
      <Footer />
    </div>
  );
}
