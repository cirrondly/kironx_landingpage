"use client";

import PrincingContent from "./PrincingContent";


const Pricing: React.FC = () => {
  return (
    <div
      aria-label="Pricing"
      className="top-0 relative bg-linear-to-t from-stone-50 to-stone-100 p-6 mx-auto h-full w-full"
    >
      <PrincingContent />
    </div>
  );
};

export default Pricing;
