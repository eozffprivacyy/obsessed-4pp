# Obsessed Service Discord — Prompt Kit Completo

Pacote gerado a partir da prévia interativa aprovada (espelhada em `https://larpbots.com/` + identidade e imagens originais de `https://eozffprivacyy.github.io/obsessed-4pp/`), já com **animações ultra** e **valores atualizados** (Bot: **Mensal Sob consulta**, **Trimestral Sob consulta**, **Anual Sob consulta**).

## Conteúdo do ZIP

- `00_README.md` — Este guia rápido.
- `01_PROMPT_MESTRE_COMPLETA.md` — Prompt completa (copiar e colar) com todos os requisitos, visual, animações ultra, preços, abas, Painel ADM de San & Mr Psycho, Contribuidores, Comandos, SEO, responsividade e regras de deploy no GitHub Pages.
- `02_PROMPT_CURTA_RAPIDA.md` — Versão compacta da prompt para ferramentas com limite menor de texto.
- `03_DESIGN_TOKENS_E_ANIMACOES.md` — Paleta exata Dark/Light, tipografia, glassmorphism e especificação de todas as animações ultra.
- `04_ASSETS_E_DADOS_OBSESSED.json` — URLs reais do Discord CDN, links oficiais, preços confirmados (`20 / 60 / 210`), servidores reais e schemas JSON do Painel ADM (`developers` e `contributors`).
- `05_ESTRUTURA_SUPABASE_ADM.sql` — Schema SQL opcional caso escolham **Supabase** para salvar alterações do Painel ADM de verdade no GitHub Pages.
- `06_SCRIPT_SYNC_DISCORD.js` — Script pronto (ES module) que sincroniza automaticamente os perfis de **San (`1495422398122692891`)** e **Mr Psycho (`1321935635631837208`)** com o Discord (via `founders.json` do bot / `japi.rest` / presença opcional `lanyard.rest` + fallback seguro).
- `preview/obsessed_service_preview.html` — Prévia interativa ultra animada com todas as imagens originais + perfis reais de San e Mr Psycho embutidos.
- `assets_originais/` — Imagens originais do `obsessed-4pp` prontas para uso no repositório do site (sem depender de base64 gigante).

## Como usar

1. Abra `01_PROMPT_MESTRE_COMPLETA.md`, copie todo o texto (preenchendo os poucos campos entre colchetes `[ ... ]` que forem específicos, como o link do Discord de suporte/tickets e a foto do San, se desejar).
2. Cole na IA/gerador de código de sua preferência **ou** envie o `.zip` inteiro como contexto.
3. Ao publicar no GitHub Pages (`obsessed-4pp`), use a pasta `assets_originais/` (ou as URLs de `04_ASSETS_E_DADOS_OBSESSED.json`) e remova a referência quebrada a `gif1.gif` (404) do `comandos.html`.
