import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";

export default function EmailPage() {
  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <div className="hero">
          <h1 className="hero-title">Email Support</h1>
          <p className="hero-text">Get help via email within 24 hours</p>
        </div>

        <CardBox>
          <h2 className="section-title">Send Us a Message</h2>
          <form style={{ marginTop: "1.5rem" }}>
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Your Email</label>
              <input 
                type="email" 
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "0.25rem"
                }}
                required
              />
            </div>
            
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Subject</label>
              <select style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #ddd",
                borderRadius: "0.25rem"
              }}>
                <option>Select a topic</option>
                <option>Account Inquiry</option>
                <option>Technical Support</option>
                <option>Billing Question</option>
                <option>Other</option>
              </select>
            </div>
            
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Message</label>
              <textarea 
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "0.25rem",
                  minHeight: "150px"
                }}
                required
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="pack-button"
              style={{ width: "100%" }}
            >
              Send Message
            </button>
          </form>
        </CardBox>

        <CardBox>
          <h2 className="section-title">Direct Email Addresses</h2>
          <div style={{ marginTop: "1rem" }}>
            {[
              { department: "Customer Support", email: "support@vodafone.al" },
              { department: "Billing Department", email: "billing@vodafone.al" },
              { department: "Business Services", email: "business@vodafone.al" }
            ].map((item, index) => (
              <div 
                key={index} 
                style={{ 
                  padding: "1rem 0",
                  borderBottom: index < 2 ? "1px solid #eee" : "none"
                }}
              >
                <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>{item.department}</h3>
                <a 
                  href={`mailto:${item.email}`}
                  style={{ color: "#e60000", textDecoration: "none" }}
                >
                  {item.email}
                </a>
              </div>
            ))}
          </div>
        </CardBox>
      </main>
      
      <Footer />
    </div>
  );
}