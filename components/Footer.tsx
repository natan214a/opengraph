import React from 'react';
export default function Footer() {
  return (
    <footer className="bg-white mt-12 py-8">
      <div className="max-w-5xl mx-auto px-4 text-sm">
        <div className="mb-4">© {new Date().getFullYear()} Quebre o Ciclo — Todos os direitos reservados</div>
        <div className="space-x-4">
          <a href="/politica-privacidade">Política de Privacidade</a>
          <a href="/termos">Termos de Uso</a>
          <a href="/reembolso">Política de Reembolso</a>
        </div>
        <div className="mt-4 text-red-600">HOTLINE_AJUDA: PLACEHOLDER — substituir antes do publish</div>
      </div>
    </footer>
  );
}
