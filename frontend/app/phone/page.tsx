"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";

export default function PhonePage() {
  const supportNumbers = [
    { department: "Customer Service", number: "+355 4 123 4567", available: "24/7" },
    { department: "Technical Support", number: "+355 4 123 4568", available: "6:00-24:00" },
    { department: "Business Clients", number: "+355 4 123 4569", available: "8:00-20:00" }
  ];

  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <div className="hero">
          <h1 className="hero-title">Phone Support</h1>
          <p className="hero-text">Speak directly with our support team</p>
        </div>

        <CardBox>
          <h2 className="section-title">Contact Numbers</h2>
          <div style={{ marginTop: "1.5rem" }}>
            {supportNumbers.map((item, index) => (
              <div 
                key={index} 
                style={{ 
                  padding: "1.25rem",
                  backgroundColor: index % 2 === 0 ? "#f9f9f9" : "white",
                  borderRadius: "0.5rem",
                  marginBottom: "0.75rem"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>{item.department}</h3>
                    <p style={{ color: "#666", fontSize: "0.9rem" }}>Available: {item.available}</p>
                  </div>
                  <a 
                    href={`tel:${item.number.replace(/\s/g, "")}`}
                    style={{
                      padding: "0.5rem 1rem",
                      backgroundColor: "#e60000",
                      color: "white",
                      borderRadius: "0.25rem",
                      textDecoration: "none",
                      alignSelf: "center"
                    }}
                  >
                    Call Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </CardBox>

        <CardBox>
          <h2 className="section-title">Call Center Tips</h2>
          <ul style={{ listStyle: "none", marginTop: "1rem" }}>
            {[
              "Have your account number ready",
              "Call during non-peak hours (10am-12pm) for faster service",
              "For lost/stolen phones, call immediately to block your SIM"
            ].map((tip, index) => (
              <li 
                key={index} 
                style={{ 
                  padding: "0.75rem 0",
                  borderBottom: index < 2 ? "1px solid #eee" : "none",
                  display: "flex",
                  gap: "0.5rem"
                }}
              >
                <span>•</span> {tip}
              </li>
            ))}
          </ul>
        </CardBox>

        <CardBox className="text-center">
          <h3>International Calling</h3>
          <p style={{ marginBottom: "1rem" }}>
            Calling from abroad? Use our international number: +355 42 123 456
          </p>
          <button 
            className="pack-button"
            onClick={() => window.location.href = '/roaming'}
          >
            Learn About Roaming
          </button>
        </CardBox>
      </main>
      
      <Footer />
    </div>
  );
}