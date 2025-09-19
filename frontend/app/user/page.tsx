"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardBox from "@/components/CardBox";

type UserDTO = {
  id: number;
  name: string;
  surname: string;
  email: string;
  phone: string;
};

type ActivationDTO = {
  activationId: number;
  packageName: string;
  activationDate: string; // ISO string
  status: "ACTIVATED" | "INACTIVE" | string;
};

export default function UserPage() {
  const [phone, setPhone] = useState("");
  const [user, setUser] = useState<UserDTO | null>(null);
  const [activations, setActivations] = useState<ActivationDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingActs, setLoadingActs] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080";

 
  const prettyDate = (iso: string) =>
    new Date(iso).toLocaleString(undefined, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

  const statusBadge = (status: string) => {
    const s = (status || "").toUpperCase();
    const style: React.CSSProperties =
      s === "ACTIVATED"
        ? { background: "#e6ffed", color: "#0a7a28", border: "1px solid #b7f7c6" }
        : { background: "#fff4e5", color: "#8a4b00", border: "1px solid #ffd8a8" };
    return (
      <span
        style={{
          ...style,
          padding: "0.25rem 0.5rem",
          borderRadius: "999px",
          fontSize: "0.85rem",
          fontWeight: 600,
          whiteSpace: "nowrap",
        }}
      >
        {s}
      </span>
    );
  };

  const fetchUserAndActivations = async (p: string) => {
    setLoading(true);
    setError(null);
    setUser(null);
    setActivations([]);
    try {
      //  user by phone
      const userData = await fetch(`${base}/api/users/by-phone/${encodeURIComponent(p)}`);
      if (userData.status === 404) throw new Error("No user found with that phone number.");
      if (!userData.ok) throw new Error(`Failed to load user (status ${userData.status}).`);
      const u: UserDTO = await userData.json();
      setUser(u);

      //  activations by user id
      setLoadingActs(true);
      const userActs = await fetch(`${base}/api/activations/user/${u.id}`);
      if (!userActs.ok) throw new Error(`Failed to load activations (status ${userActs.status}).`);
      const acts: ActivationDTO[] = await userActs.json();
      setActivations(acts);
    } catch (e: any) {
      setError(e?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      setLoadingActs(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = phone.trim();
    if (!p) return;
    localStorage.setItem("last_phone", p);
    fetchUserAndActivations(p);
  };

  const sortedActivations = useMemo(
    () =>
      [...activations].sort(
        (a, b) => new Date(b.activationDate).getTime() - new Date(a.activationDate).getTime()
      ),
    [activations]
  );

  return (
    <div className="page">
      <Header />
      <main className="main">
        <CardBox>
          <h2 className="section-title">User Information</h2>

          {/* Search form */}
          <form onSubmit={handleSubmit} style={{ marginTop: "1.5rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem" }}>
              User phone number:
            </label>
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 3559xxxxxxx"
                style={{
                  flex: 1,
                  minWidth: 220,
                  padding: "0.75rem",
                  border: "1px solid #ddd",
                  borderRadius: "0.5rem",
                }}
                required
              />
              <button
                type="submit"
                className="pack-button"
                style={{ width: "auto", padding: "0.75rem 1.25rem", whiteSpace: "nowrap" }}
                disabled={loading}
              >
                {loading ? "Checking…" : "Check User"}
              </button>
            </div>
          </form>

          {/* Error */}
          {error && (
            <div style={{ marginTop: "1rem", color: "#b00020", fontWeight: 500 }}>{error}</div>
          )}

          {/* Profile */}
          {user && (
            <div
              style={{
                marginTop: "2rem",
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: "1rem",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "999px",
                  background: "#e60000",
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                  fontWeight: 800,
                  fontSize: "1.1rem",
                }}
                title="Vodafone"
              >
                P
              </div>

              <div>
                <h3 style={{ margin: 0, fontSize: "1.25rem" }}>Profile</h3>
                <p style={{ margin: "0.25rem 0" }}>
                  <strong>Name:</strong> {user.name} {user.surname}
                </p>
                <p style={{ margin: "0.25rem 0" }}>
                  <strong>Email:</strong> {user.email || "—"}
                </p>
                <p style={{ margin: "0.25rem 0" }}>
                  <strong>Phone:</strong> {user.phone}
                </p>
              </div>
            </div>
          )}

          {/* Activations (read-only) */}
          {user && (
            <div style={{ marginTop: "2rem" }}>
              <h3 style={{ marginBottom: "0.75rem" }}>Activations</h3>

              {loadingActs ? (
                <div style={{ padding: "0.5rem 0" }}>Loading activations…</div>
              ) : sortedActivations.length === 0 ? (
                <div style={{ padding: "0.5rem 0", color: "#666" }}>
                  No activations found for this user.
                </div>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "separate",
                      borderSpacing: 0,
                      borderRadius: "0.5rem",
                      overflow: "hidden",
                    }}
                  >
                    <thead>
                      <tr style={{ background: "#f8f9fa" }}>
                        <th style={th}>Package</th>
                        <th style={th}>Status</th>
                        <th style={thRight}>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedActivations.map((a, idx) => (
                        <tr key={a.activationId} style={{ background: idx % 2 ? "#fff" : "#fcfcfc" }}>
                          <td style={td}>{a.packageName}</td>
                          <td style={td}>{statusBadge(a.status)}</td>
                          <td style={tdRight}>{prettyDate(a.activationDate)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </CardBox>
      </main>
      <Footer />
    </div>
  );
}

// table styles
const th: React.CSSProperties = {
  textAlign: "left",
  padding: "0.75rem 1rem",
  borderBottom: "1px solid #eee",
  fontWeight: 700,
  fontSize: "0.95rem",
};
const thRight: React.CSSProperties = { ...th, textAlign: "right" };

const td: React.CSSProperties = {
  padding: "0.75rem 1rem",
  borderBottom: "1px solid #f2f2f2",
  verticalAlign: "middle",
};
const tdRight: React.CSSProperties = { ...td, textAlign: "right" };
