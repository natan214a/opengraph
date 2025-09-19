# Pare de Apostar - template Next.js + Tailwind

## Como usar

1. Copie os arquivos para um repositório
2. Renomeie/atualize `.env.example` para `.env.local` com suas chaves
3. `npm install` (Node 20+, NPM 9+)
4. `npm run dev`

## Checklist antes do publish
- Substituir HOTLINE_AJUDA e links legais
- Validar provas sociais (não publicar placeholders)
- Configurar gateway de pagamento e links seguros
- Configurar analytics e consent mode
- Testes Lighthouse (LCP < 2.5s, CLS < 0.1)

## TODO
- Implementar rate-limit IP-based
- Integrar com Stripe / PagSeguro (checkout seguro)
- Completar JSON-LD e sitemap.xml
