"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";
import ExpandableCard from "@/components/ExpandableCard";

export default function FAQPage() {
  const faqs = [
    {
      question: "How do I activate my SIM card?",
      answer: "You can activate your SIM by calling 1234 from your mobile or visiting any Vodafone store."
    },
    {
      question: "What's your coverage like in rural areas?",
      answer: "We cover 98% of populated areas in Albania with our 4G network."
    },
    {
      question: "How can I check my data balance?",
      answer: "Dial *123# or check in the My Vodafone app."
    }
  ];

  return (
    <div className="page">
      <Header />
      
      <main className="main">
        <div className="hero">
          <h1 className="hero-title">Frequently Asked Questions</h1>
          <p className="hero-text">Quick answers to common questions</p>
        </div>

        <CardBox>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, index) => (
              <ExpandableCard key={index} title={faq.question}>
                <p>{faq.answer}</p>
              </ExpandableCard>
            ))}
          </div>
        </CardBox>

        <CardBox className="text-center">
          <h3>Still need help?</h3>
          <p>Our support team is available 24/7</p>
          <button 
            className="pack-button" 
            style={{ marginTop: '1rem' }}
            onClick={() => window.location.href = '/contact'}
          >
            Contact Support
          </button>
        </CardBox>
      </main>

      <Footer />
    </div>
  );
}
