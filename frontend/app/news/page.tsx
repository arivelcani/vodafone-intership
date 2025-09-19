"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";
import { useMemo, useState } from "react";

export default function NewsPage() {
  const newsItems = [
    {
      title: "Vodafone Albania Launches 5G Network",
      date: "May 15, 2024",
      excerpt:
        "We're proud to announce the rollout of our 5G network in major cities across Albania.",
      category: "Network",
    },
    {
      title: "New Unlimited Data Plans Available",
      date: "April 2, 2024",
      excerpt:
        "Introducing our new range of unlimited data packages for mobile and home internet.",
      category: "Products",
    },
  ];

  const [filter, setFilter] = useState<"All" | "Network" | "Products">("All");
  const visibleItems = useMemo(() => {
    if (filter === "All") return newsItems;
    return newsItems.filter((n) => n.category === filter);
  }, [filter, newsItems]);

  const activeBtn = {
    padding: "0.5rem 1rem",
  } as const;

  const inactiveBtn = {
    padding: "0.5rem 1rem",
    backgroundColor: "#f0f0f0",
    color: "#333",
  } as const;

  return (
    <div className="page">
      <Header />

      <main className="main">
        <div className="hero">
          <h1 className="hero-title">Company News</h1>
          <p className="hero-text">Stay updated with our latest announcements</p>
        </div>

        {/* Filter buttons */}
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
          <button
            className="pack-button"
            style={filter === "All" ? activeBtn : inactiveBtn}
            onClick={() => setFilter("All")}
          >
            All News
          </button>

          <button
            className="pack-button"
            style={filter === "Network" ? activeBtn : inactiveBtn}
            onClick={() => setFilter("Network")}
          >
            Network
          </button>

          <button
            className="pack-button"
            style={filter === "Products" ? activeBtn : inactiveBtn}
            onClick={() => setFilter("Products")}
          >
            Products
          </button>
        </div>

        {/* News list (filtered) */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {visibleItems.map((news, index) => (
            <CardBox key={index}>
              <div style={{ display: "flex", gap: "1.5rem" }}>
                <div
                  style={{
                    width: "120px",
                    height: "120px",
                    backgroundColor: "#f0f0f0",
                    borderRadius: "0.5rem",
                  }}
                ></div>
                <div>
                  <span
                    style={{
                      display: "inline-block",
                      backgroundColor: "#e60000",
                      color: "white",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "0.25rem",
                      fontSize: "0.75rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {news.category}
                  </span>
                  <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>
                    {news.title}
                  </h3>
                  <p style={{ color: "#666", marginBottom: "0.5rem" }}>{news.date}</p>
                  <p style={{ marginBottom: "1rem" }}>{news.excerpt}</p>
                  <a href="#" style={{ color: "#e60000", textDecoration: "none" }}>
                    Read More →
                  </a>
                </div>
              </div>
            </CardBox>
          ))}
        </div>

        
      </main>

      <Footer />
    </div>
  );
}
