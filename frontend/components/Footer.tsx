import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-antique-900 text-antique-100 py-8">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-lg font-serif mb-2">Zman Store</h2>
        <p className="text-sm text-antique-300 mb-4">
          Preserving history, one artifact at a time.
        </p>
        <div className="text-xs text-antique-400">
          &copy; {new Date().getFullYear()} Zman Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
