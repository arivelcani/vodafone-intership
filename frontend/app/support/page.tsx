import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";

export default function SupportPage() {
  return (
    <div className="page">
      <Header />
      <main className="main">
        <h1 className="hero-title">Support</h1>

        <CardBox>
          <h3>Contact Points:</h3>
          <p>Phone number: +35569140</p>
          <p>Whats App: +355699000140</p>

          <label>
            Please express your concern:
            <textarea id="input"></textarea>
          </label>

          <button id="sendBtn">Send</button>
          <p id="sendMessage" className=""></p>
        </CardBox>
      </main>
      <Footer />
    </div>
  );
}
