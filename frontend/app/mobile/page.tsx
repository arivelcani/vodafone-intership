"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PackCard from "@/components/PackCard";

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

export default function MobilePage() {
  const [packs, setPacks] = useState<PackageDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080";
    fetch(`${base}/api/packages/type/MOBILE`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch (${res.status})`);
        return res.json();
      })
      .then((data: PackageDTO[]) => setPacks(data))
      .catch((err) => setError(err.message || "Failed to load packages"))
      .finally(() => setLoading(false));
  }, []);

  // small helpers to present DB values nicely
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
        <section>
          <h1 className="section-title">Mobile Packs</h1>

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

          {/* Optional: empty state */}
          {!loading && !error && packs.length === 0 && (
            <div>No mobile packs yet.</div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
