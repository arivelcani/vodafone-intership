import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";

export default function ContactPage() {
  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <div className="hero">
          <h1 className="hero-title">Contact Us</h1>
          <p className="hero-text">We're here to help 24/7</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <CardBox>
            <h2 className="section-title">📞 Phone Support</h2>
            <p style={{ margin: '1rem 0' }}>Available 24/7</p>
            <a 
              href="tel:+35512345678" 
              style={{
                display: 'inline-block',
                padding: '0.75rem 1.5rem',
                backgroundColor: '#e60000',
                color: 'white',
                borderRadius: '0.5rem',
                textDecoration: 'none'
              }}
            >
              Call +355 123 45678
            </a>
          </CardBox>

          <CardBox>
            <h2 className="section-title">✉️ Email</h2>
            <p style={{ margin: '1rem 0' }}>Response within 24 hours</p>
            <a 
              href="mailto:support@vodafone.al" 
              style={{
                display: 'inline-block',
                padding: '0.75rem 1.5rem',
                backgroundColor: '#e60000',
                color: 'white',
                borderRadius: '0.5rem',
                textDecoration: 'none'
              }}
            >
              Email Us
            </a>
          </CardBox>
        </div>

        <CardBox>
          <h2 className="section-title">🏢 Visit Us</h2>
          <p style={{ margin: '1rem 0' }}>Vodafone Albania Headquarters</p>
          <p>Rr. Pjetër Bogdani, Tirana 1001</p>
          <div style={{ height: '300px', backgroundColor: '#f0f0f0', marginTop: '1rem' }}>
            {/* Map would go here */}
          </div>
        </CardBox>
      </main>
      
      <Footer />
    </div>
  );
}