import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-zinc-900 py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} Nuvuria – Tecnologia aplicada a periféricos
        </p>
      </div>
    </footer>
  );
};
