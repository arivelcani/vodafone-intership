import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";
import ExpandableCard from "@/components/ExpandableCard";

export default function CareersPage() {
  const jobOpenings = [
    {
      title: "Frontend Developer",
      department: "Technology",
      location: "Tirana",
      description: "Develop customer-facing web applications using React and Next.js"
    },
    {
      title: "Customer Support Specialist",
      department: "Operations",
      location: "Durrës",
      description: "Provide excellent service to our mobile and internet customers"
    }
  ];

  const benefits = [
    "Competitive salaries & performance bonuses",
    "Health insurance & wellness programs",
    "Continuous training and development",
    "Flexible work arrangements",
    "Employee discount on services"
  ];

  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <div className="hero">
          <h1 className="hero-title">Build Your Career With Us</h1>
          <p className="hero-text">Join Albania's leading telecommunications team</p>
        </div>

        <CardBox>
          <h2 className="section-title">Current Openings</h2>
          <div style={{ marginTop: "1.5rem" }}>
            {jobOpenings.map((job, index) => (
              <ExpandableCard 
                key={index}
                title={`${job.title} - ${job.department} (${job.location})`}
              >
                <p>{job.description}</p>
                <button 
                  className="pack-button"
                  style={{ marginTop: "1rem" }}
                >
                  Apply Now
                </button>
              </ExpandableCard>
            ))}
          </div>
        </CardBox>

        <CardBox>
          <h2 className="section-title">Employee Benefits</h2>
          <ul style={{ listStyle: "none", marginTop: "1rem" }}>
            {benefits.map((benefit, index) => (
              <li key={index} style={{ 
                padding: "0.75rem 0",
                borderBottom: index < benefits.length - 1 ? "1px solid #eee" : "none",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}>
                <span>✓</span> {benefit}
              </li>
            ))}
          </ul>
        </CardBox>

        <CardBox className="text-center">
          <h3>Not seeing your perfect role?</h3>
          <p>We're always looking for talented people. Send us your CV!</p>
          <button 
            className="pack-button" 
            style={{ marginTop: "1rem" }}
          >
            Submit General Application
          </button>
        </CardBox>
      </main>
      
      <Footer />
    </div>
  );
}