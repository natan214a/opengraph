import Link from 'next/link';
import React from 'react';

export function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" aria-label="Ir para o início">
          <strong>Quebre o Ciclo</strong>
        </Link>
        <nav>
          <a className="mr-4" href="#benefits">Benefícios</a>
          <a className="mr-4" href="#how">Como funciona</a>
          <a className="mr-4" href="#testimonials">Depoimentos</a>
          <a className="mr-4" href="#faq">FAQ</a>
        </nav>
      </div>
    </header>
  );
}
