import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";

export default function PackagesPage() {
  const packageTypes = [
    {
      name: "Mobile Plans",
      description: "Voice, SMS and data packages for your smartphone",
      link: "/mobile"
    },
    {
      name: "Home Internet",
      description: "High-speed broadband for your home",
      link: "/internet"
    },
    {
      name: "TV Bundles",
      description: "Entertainment packages with premium channels",
      link: "/fits-tv"
    },
    {
      name: "Business Solutions",
      description: "Custom packages for companies",
      link: "/business"
    }
  ];

  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <div className="hero">
          <h1 className="hero-title">Our Packages</h1>
          <p className="hero-text">Find the perfect plan for your needs</p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
          margin: "2rem 0"
        }}>
          {packageTypes.map((pkg, index) => (
            <CardBox 
              key={index}
              style={{ 
                textAlign: "center",
                padding: "2rem 1.5rem",
                borderTop: "4px solid #e60000"
              }}
            >
              <div style={{ 
                fontSize: "2.5rem",
                marginBottom: "1rem",
                color: "#e60000"
              }}>
                {["📱", "🏠", "📺", "💼"][index]}
              </div>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{pkg.name}</h3>
              <p style={{ marginBottom: "1.5rem", color: "#666" }}>{pkg.description}</p>
              <a
                href={pkg.link}
                className="pack-button"
                style={{ textDecoration: "none" }}
              >
                View Packages
              </a>
            </CardBox>
          ))}
        </div>

        <CardBox className="text-center">
          <h2 className="section-title">Special Offers</h2>
          <p style={{ marginBottom: "1.5rem" }}>
            Currently running promotions and limited-time deals
          </p>
          <div style={{ 
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap"
          }}>
            <button className="pack-button">Family Bundles</button>
            <button className="pack-button">Student Discounts</button>
            <button className="pack-button">New Customer Deals</button>
          </div>
        </CardBox>

        <CardBox>
          <h2 className="section-title">Need Help Choosing?</h2>
          <p style={{ marginBottom: "1.5rem" }}>
            Answer a few questions and we'll recommend the perfect package for you.
          </p>
          <button 
            className="pack-button"
            style={{ width: "100%" }}
          >
            Start Package Finder
          </button>
        </CardBox>
      </main>
      
      <Footer />
    </div>
  );
}