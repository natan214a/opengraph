import React from 'react';
export default function Benefits() {
  return (
    <section id="benefits" className="py-12">
      <h2 className="text-2xl font-semibold">O que você ganha</h2>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <div className="p-4 bg-white rounded shadow">Plano diário de 15 minutos</div>
        <div className="p-4 bg-white rounded shadow">Ferramentas para bloquear gatilhos</div>
        <div className="p-4 bg-white rounded shadow">Planilha de controle financeiro</div>
      </div>
    </section>
  );
}
