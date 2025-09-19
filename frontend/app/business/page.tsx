'use client';

import { useState } from "react";
import ActivationModal from "@/components/ActivationModal";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function BusinessPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleActivate = (userData: {
    name: string;
    surname: string;
    email: string;
    phone: string;
  }) => {
    console.log("Activating with:", userData);
    // Add your activation logic here
    setIsModalOpen(false);
  };

  return (
    <div className="page">
      <Header />
      <button onClick={() => setIsModalOpen(true)}>
        Activate Package
      </button>
      
      <ActivationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleActivate}
        title="Activate Tourist Package"
        submitText="Confirm Activation"
      />
      <Footer/>
    </div>
  );
}