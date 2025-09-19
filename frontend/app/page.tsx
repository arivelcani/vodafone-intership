"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PackCard from "@/components/PackCard";
import { ActivationStep } from "@/components/ActivationStep";

type PackageDTO = {
  id: number;
  name: string;
  type: string;
  description: string | null;
  price: number;
  validityDays: number | null;
  dataAllowance: string | null;
  voiceAllowance: string | null;
  smsAllowance: string | null;
  active: boolean;
};

const activationSteps = [
  { number: "1", title: "Choose Pack", text: "Select the tourist pack that fits your needs" },
  { number: "2", title: "Click Activate", text: "Press the activate button on your chosen pack" },
  { number: "3", title: "Start Using", text: "Your pack is ready to use immediately" },
  { number: "4", title: "Enjoy", text: "Have a wonderful vacation with our network" },
];

export default function HomePage() {
  const [packs, setPacks] = useState<PackageDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080";
    fetch(`${base}/api/packages/type/TOURIST`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch (${res.status})`);
        return res.json();
      })
      .then((data: PackageDTO[]) => setPacks(data))
      .catch((err) => setError(err.message || "Failed to load packages"))
      .finally(() => setLoading(false));
  }, []);

  const formatPrice = (n?: number | null) => (typeof n === "number" ? `${n} L` : "-");
  const formatDuration = (d?: number | null) => (typeof d === "number" ? `${d} days` : "-");
  const featureList = (p: PackageDTO) => [
    p.dataAllowance ? `${p.dataAllowance} Data` : "—",
    p.voiceAllowance ? p.voiceAllowance : "—",
    p.smsAllowance ? p.smsAllowance : "—",
  ];

  return (
    <div className="page">
      <Header />

      <main className="main">
        <section className="hero">
          <h1 className="hero-title">Welcome to Vodafone Albania</h1>
          <p className="hero-text">
            Stay connected during your visit to Albania with our special tourist packages.
          </p>
        </section>

        <section>
          <h2 className="section-title">Tourist Packs</h2>

          {loading && <div>Loading...</div>}
          {error && <div style={{ color: "red" }}>{error}</div>}

          {!loading && !error && (
            <div className="pack-grid">
              {packs.map((p) => (
                <PackCard
                  key={p.id}
                  title={p.name}
                  subtitle={p.description || ""}
                  price={formatPrice(p.price)}
                  duration={formatDuration(p.validityDays)}
                  features={featureList(p)}
                  id={p.id}
                />
              ))}
            </div>
          )}

          {!loading && !error && packs.length === 0 && <div>No tourist packs yet.</div>}
        </section>

        <h2 className="section-title">How to Activate</h2>
        <div className="steps">
          {activationSteps.map((s) => (
            <ActivationStep key={s.number} number={s.number} title={s.title} text={s.text} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
