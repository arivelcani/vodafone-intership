import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";

export default function WhatsAppPage() {
  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <div className="hero">
          <h1 className="hero-title">WhatsApp Support</h1>
          <p className="hero-text">Get help instantly via WhatsApp</p>
        </div>

        <CardBox className="text-center">
          <div style={{ fontSize: "5rem", margin: "1rem 0" }}>💬</div>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Chat with us on WhatsApp</h2>
          <p style={{ marginBottom: "2rem" }}>
            Our support team is available 24/7 to answer your questions about 
            your account, services, or technical issues.
          </p>
          <a
            href="https://wa.me/35512345678"
            className="pack-button"
            style={{ 
              display: "inline-block",
              textDecoration: "none"
            }}
          >
            Open WhatsApp Chat
          </a>
        </CardBox>

        <CardBox>
          <h2 className="section-title">WhatsApp Support Hours</h2>
          <ul style={{ listStyle: "none" }}>
            <li style={{ padding: "0.75rem 0", borderBottom: "1px solid #eee" }}>
              <strong>Monday-Friday:</strong> 8:00 - 20:00
            </li>
            <li style={{ padding: "0.75rem 0" }}>
              <strong>Weekends:</strong> 9:00 - 18:00
            </li>
          </ul>
        </CardBox>

        <CardBox>
          <h2 className="section-title">What can we help with?</h2>
          <ul style={{ listStyle: "none" }}>
            {[
              "Account balance and payments",
              "Service activation",
              "Technical troubleshooting",
              "Package upgrades"
            ].map((item, index) => (
              <li key={index} style={{ 
                padding: "0.75rem 0",
                borderBottom: index < 3 ? "1px solid #eee" : "none",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}>
                <span>✓</span> {item}
              </li>
            ))}
          </ul>
        </CardBox>
      </main>
      
      <Footer />
    </div>
  );
}