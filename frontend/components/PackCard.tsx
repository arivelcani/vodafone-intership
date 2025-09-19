"use client";

import { useState } from "react";
import ActivationModal from "@/components/ActivationModal";

interface PackCardProps {
  id: number;
  title: string;
  subtitle: string;
  price: string;
  duration: string;
  features: string[];
}

export default function PackCard({
  id,
  title,
  subtitle,
  price,
  duration,
  features,
}: PackCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalActivate = async (userData: {
    name: string;
    surname: string;
    email: string;
    phone: string;
  }) => {
    const activationData = { ...userData, packageId: id };

    try {
      const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080";
      const res = await fetch(`${base}/api/activations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(activationData),
      });

      if (!res.ok) {
        if (res.status === 409) {
          const text = await res.json();
          alert(text || "This package is already active for this user.");
          return;
        }
        throw new Error(`Failed with status ${res.status}`);
      }

      const result = await res.json();
      console.log("Activation saved:", result);

      alert("Activation successful!");
    } catch (err) {
      console.error("Activation failed:", err);
      alert("Failed to activate. Try again.");
    } finally {
      setIsModalOpen(false);
    }
  };

  return (
    <div className="pack-card">
      {/* Card Header */}
      <div className="pack-header">
        <h3 className="pack-title">{title}</h3>
        <p className="pack-subtitle">{subtitle}</p>
        <div className="pack-price">{price}</div>
        <div className="pack-duration">{duration}</div>
      </div>

      {/* Card Body */}
      <div className="pack-body">
        <ul className="pack-features">
          {features.map((feature, index) => (
            <li key={index} className="pack-feature">
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Card Footer */}
      <div className="pack-footer">
        <button
          className="pack-button"
          onClick={() => setIsModalOpen(true)}
          disabled={false}
        >
          Activate
        </button>

        <ActivationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleModalActivate}
          title={`Activate ${title}`}
          submitText="Confirm Activation"
        />
      </div>
    </div>
  );
}
