import React from 'react';

const HEADLINE = 'Pare o ciclo das apostas: recupere controle e paz financeira.';
const SUBHEAD = 'Um método simples em 7 dias para reduzir impulsos e reconstruir sua rotina — sem julgamentos.';
const ALT_HEADLINE = 'Recupere sua paz: 7 dias para sair das apostas.';

export default function Hero() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold">{HEADLINE}</h1>
          <p className="mt-4 text-lg">{SUBHEAD}</p>
          <div className="mt-6 flex gap-3">
            <a href="#checkout" className="inline-block px-6 py-3 rounded-md bg-emerald-600 text-white font-semibold">Começar Agora</a>
            <a href="#lead" className="inline-block px-6 py-3 rounded-md border">Receber Aula 1 Grátis</a>
          </div>
          <ul className="mt-6 list-disc pl-5">
            <li>Plano diário de 15 minutos para neutralizar gatilhos.</li>
            <li>Ferramentas práticas para bloquear sites e redefinir hábitos.</li>
            <li>Controle financeiro com planilhas fáceis de usar.</li>
          </ul>
        </div>
        <div className="flex-1">
          <img src="/images/hero.webp" alt="Pessoa aliviada revisando extrato financeiro" className="w-full rounded-lg shadow" />
        </div>
      </div>
    </section>
  );
}
