import React from "react";

type CardBoxProps = {
  children: React.ReactNode;
  className?: string;
};

export default function CardBox({ children, className = "" }: CardBoxProps) {
  return (
    <div className={`card-box ${className}`}>
      {children}
    </div>
  );
}
