import React from 'react';
export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12">
      <h3 className="text-xl font-semibold">O que usuários dizem (substituir antes do publish)</h3>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <blockquote className="p-4 bg-white rounded">"Recuperei meu sono e controle." — A. S., SP <small className="text-red-600">(NÃO PUBLICAR SEM VALIDAÇÃO)</small></blockquote>
        <blockquote className="p-4 bg-white rounded">"Método direto e sem julgamentos." — R. M., RJ <small className="text-red-600">(NÃO PUBLICAR SEM VALIDAÇÃO)</small></blockquote>
        <blockquote className="p-4 bg-white rounded">"Ferramentas práticas e planilha que funcionam." — L. T., BH <small className="text-red-600">(NÃO PUBLICAR SEM VALIDAÇÃO)</small></blockquote>
      </div>
    </section>
  );
}
