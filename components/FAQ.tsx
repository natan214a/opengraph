import React from 'react';
export default function FAQ() {
  const faqs = [
    { q: 'E se eu recair?', a: 'Recaídas são comuns; o plano inclui estratégias de retomada e apoio.' },
    { q: 'Preciso expor minha identidade?', a: 'Não — a comunidade é anônima por padrão.' },
    { q: 'Funciona sem terapia?', a: 'O programa é complementar e não substitui terapia profissional.' },
    { q: 'Posso pedir reembolso?', a: 'Sim — política de 7 dias. Leia os termos.' },
    { q: 'Quanto tempo por dia?', a: 'Cerca de 15 minutos de atividades práticas.' },
    { q: 'As minhas informações estão seguras?', a: 'Sim — usamos HTTPS e não armazenamos tokens no código.' },
    { q: 'Como o pagamento é processado?', a: 'Via checkout seguro (stripe/PG). Não armazenamos dados sensíveis.' }
  ];

  return (
    <section id="faq" className="py-12">
      <h3 className="text-xl font-semibold">FAQ</h3>
      <dl className="mt-4 space-y-4">
        {faqs.map((f) => (
          <div key={f.q}>
            <dt className="font-semibold">{f.q}</dt>
            <dd className="mt-1 text-sm">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
