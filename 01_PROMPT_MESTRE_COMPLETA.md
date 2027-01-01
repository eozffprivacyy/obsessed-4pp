# PROMPT MESTRE — SITE "OBSESSED SERVICE DISCORD" (ULTRA ANIMADO)

Copie e cole todo o bloco abaixo na IA ou ferramenta de desenvolvimento desejada:

---

```text
Atue como um desenvolvedor front-end/full-stack sênior e designer UI/UX especialista em landing pages modernas para bots de Discord.

OBJETIVO
Crie o site completo e responsivo chamado **Obsessed Service Discord**, transformando o semi-site atual `https://eozffprivacyy.github.io/obsessed-4pp/` e espelhando a arquitetura, fluidez e componentes de alta conversão de `https://larpbots.com/`, porém com a identidade visual cinza, preto e rosa-choque ("estética Femme Soule") do Obsessed 4PP e nível de animação **ULTRA** (60fps, GPU-accelerated e respeitando `prefers-reduced-motion`).

O site deve ser preparado para publicação em **GitHub Pages** (`https://eozffprivacyy.github.io/obsessed-4pp/`), em português do Brasil (`pt-BR`).

====================================================================
1. REFERÊNCIAS E DADOS REAIS DO PROJETO
====================================================================
- Nome da marca: **Obsessed Service Discord** (subtítulo/bot: **Obsessed 4PP · Femme Soule**)
- Site de referência de layout/UX: `https://larpbots.com/`
- Site base a transformar: `https://eozffprivacyy.github.io/obsessed-4pp/`
- Link oficial OAuth2 para adicionar o bot:
  `https://discord.com/oauth2/authorize?client_id=1572934664937668721&permissions=8&scope=bot%20applications.commands`
- Link do Discord de suporte/vendas/tickets: `[INSERIR_LINK_CONVITE_DISCORD]`
- Servidores reais atuais (2):
  1. `MCB - Taverna MisTer` (43 membros, ID `999135117366788127`)
  2. `Plataforma K` (40 membros, ID `1559310703217614980`)
- Total real de comandos no catálogo (`comandos.json`): **134 comandos carregáveis** (`131` prefixo `!` e `100` slash `/`).
- Parceira oficial: **HackTheWorld** (`https://hacktheworld.lat/` — labs de hacking ético, CTF, Arena 1v1, clãs, 100% grátis).
- Fundadores / Developers (IDs oficiais sincronizados ao Discord):
  - **San**: ID `1495422398122692891` | username `@san_oficial` | display `𝐌͟ʀ S̷an Ϟ / Jokerzin !` | clã `𝐉𝐊` | **NITRO** | banner animado `SANART` | conta criada em `19/04/2026`.
  - **Mr Psycho**: ID `1321935635631837208` | username `@eozffprivacy` | display `⏣ 𝐌ʀ 𝐏𝐬𝐲𝐜𝐡𝐨 - 滅-𝐙𝐟𝐟` | clã `Mr` | conta criada em `26/12/2024`.
- Top ranking real (`ranking.json`): `#1 Mr Psycho / Mr Psycho` (38h43 call, 205 XP), `#2 Swy` (24min call, 85 XP), `#3 D J.J` (7min call, 82 XP), `#4 MrWest`, `#5 lyn`.
- **CORREÇÃO OBRIGATÓRIA:** No `comandos.html` atual, o logo solicita `gif1.gif` que retorna **HTTP 404**. Substitua pelo avatar oficial do bot (`bot_avatar.png` ou URL do CDN).

====================================================================
2. IMAGENS ORIGINAIS DO OBSESSED 4PP
====================================================================
Use as imagens originais da pasta `assets_originais/` (ou as URLs do `cdn.discordapp.com` listadas em `04_ASSETS_E_DADOS_OBSESSED.json`):
- **Avatar do bot (Femme Soule piscando):** logo da navbar, mascote orbital central do Hero e avatar do app na demo de IA.
- **Banner do bot (`bot_banner.png` — Bar Pandemonium / Femme Soule):** banner principal abaixo do Hero com brilho rosa e efeito diagonal sheen.
- **Arte `hero_femme_soule.webp` (garrafa rosa):** fundo translúcido do Hero (`opacity: 0.16`, `mix-blend-mode: lighten`) com scrim legível nos modos Dark e Light + card VoiceMaster.
- **Arte `bar_pandemonium.webp` (placar FAM / YOU):** card/seção em destaque do Bar Pandemonium.
- **Avatar real de Mr Psycho (`zff_avatar_live.png`):** bolha de perfil atualizada do developer Mr Psycho (`34f81119744c45e0d643af70635dae9f`) + badge do clã `Mr` (`zff_clan_mr.png`).
- **Avatar real e banner de San (`san_avatar.png`, `san_banner.gif`):** bolha de perfil do developer San (`08e1688dc252c6e1aa28ce35031e0379`), banner animado `SANART` (`a_4ef6dee3c87782a0ba9329e3b62e77d5.gif`) e badge do clã `𝐉𝐊` (`san_clan_jk.png`).
- **Ícones reais das guilds (`guild_mcb.png`, `guild_pk.png`):** marquee de servidores e cards da aba Contribuidores.
- **Avatares reais (`swy_avatar.png`, `djj_avatar.png`):** cards da aba Contribuidores.
- **Banner `hacktheworld_banner.webp` (16:9):** card de destaque da Parceira Oficial na aba Contribuidores.

====================================================================
3. IDENTIDADE VISUAL, TEMAS (DARK/LIGHT) E TIPOGRAFIA
====================================================================
- Tema padrão: **Dark Mode Obsessed** (cinza, preto profundo e rosa neon Femme Soule)
- Alternador **Claro / Escuro** no cabeçalho (espelhando o Larp Bots).
- Fontes (Google Fonts): `Plus Jakarta Sans` / `Sora` (títulos display, pesos 600–800), `Inter` / `Manrope` (corpo e UI, 400–700), `ui-monospace` (comandos e tags técnicas).
- Tokens Dark:
  - Fundo principal: `#070709` | Seções alternadas: `#0d0d11`
  - Cards: `#121217` / `#181820` | Vidro (header/cards flutuantes): `rgba(16, 16, 22, 0.78)` + `backdrop-filter: blur(18px) saturate(1.3)`
  - Primária rosa: `#ff5c8a` | Primária 2: `#ff85a8` | Soft: `rgba(255, 92, 138, 0.14)`
  - Destaque modo "Integração & Bot Custom" (como o Larp Cine troca azul por vermelho): `#c084fc` (violeta neon)
  - Status: `Ativo` `#5eead4` | `Em validação` `#fbbf24` | `Erro/Cancelar` `#fb7185`
  - Texto: `#f6f6f8` | Muted: `#a1a1b0` | Borda: `rgba(255,255,255,0.09)` | Borda rosa: `rgba(255,92,138,0.34)`
- Tokens Light:
  - Fundo: `#f8f6fa` | Seções alternadas: `#f1eaf4` | Cards: `#ffffff`
  - Primária: `#e11d74` / `#f43f8f` | Custom: `#7c3aed`
  - Texto: `#14121b` | Muted: `#5a5568` | Borda: `#e5dce9`
  - Sempre garantir alto contraste nos botões (`#ffffff` no light, `#12060a` no dark).

====================================================================
4. NAVEGAÇÃO E ARQUITETURA DE ABAS / SEÇÕES
====================================================================
**Cabeçalho sticky flutuante em formato pílula (glassmorphic):**
- Esquerda: Avatar circular da Femme Soule com brilho rosa + `Obsessed` + `Service` (em rosa).
- Centro (abas / rotas SPA ou páginas):
  1. `Início`
  2. `Funções`
  3. `Serviços`
  4. `Planos`
  5. `Developers` (San & Mr Psycho)
  6. `Contribuidores`
  7. `Comandos`
- Direita: botão alternar tema (`Claro / Escuro`), botão destacado **`Painel ADM`** (cadeado) e menu hambúrguer responsivo no mobile (`< lg`).

### 4.1. Aba `Início` (Landing Page espelhada em larpbots.com)
1. **Hero 2 colunas:**
   - Badge: `OBSESSED 4PP · VENDA & INTEGRAÇÃO DE BOTS`
   - H1 com gradiente animado shimmer: `Comunidades grandes começam com o bot certo.`
   - Subtítulo citando venda de bots, integração, Bar Pandemonium, tickets, XP, música, IA com memória e estética Femme Soule por San & Mr Psycho.
   - CTAs: `Ver planos e bots` (primário), `Serviços de integração` (outline), `Conhecer San & Mr Psycho →`.
   - 3 checkmarks: `Setup e integração completos`, `Sistemas personalizáveis V2`, `Painel ADM San & Mr Psycho`.
   - Direita (**Palco Orbital Ultra**): avatar original Femme Soule flutuando com halo blur, **3 anéis orbitais** (externo tracejado girando, interno contra-rotação com nós luminosos, e **ondas de radar** pulsando), parallax sutil ao mover o mouse e 3 mini-cards de vidro flutuando defasados (`CONTROLE / Painel ADM ativo`, `INTEGRAÇÃO / APIs & Setup`, `Obsessed 4PP · Online` com beacon ping).
2. **Banner original Obsessed 4PP / Femme Soule** com borda rosa e brilho diagonal animado (`sheen`).
3. **Faixa de estatísticas com números neon + contador animado roll-up:**
   - `2` Servidores reais ativos | `134` Comandos no catálogo | `99,9%` Disponibilidade alvo | `24/7` Suporte San & Mr Psycho
4. **Grid de Funções (8 cards):** Moderação & Automod, Economia & Bar Pandemonium, Tickets & Parcerias V2, XP/Níveis & Rankings, IA com Memória (`!obsessed`), Música via Lavalink, VoiceMaster (`Em validação`), Anti-Raid & Last.fm (`Em breve`).
5. **Como funciona (3 etapas horizontais + trilho luminoso duplo `.obs-rail`):**
   - Etapa 1: Escolha o bot ou serviço
   - Etapa 2: Integração & personalização (San & Mr Psycho)
   - Etapa 3: Gerencie com suporte real (`/analytics`)
6. **Marquee horizontal infinito de servidores & parceiros:** `MCB - Taverna MisTer`, `Plataforma K`, `HackTheWorld`, `Obsessed 4PP`, e slot `Seu servidor aqui`.
7. **Preview da aba Developers (San & Mr Psycho)** sincronizado ao vivo com o Painel ADM.
8. **Preview da aba Contribuidores & Parceira Oficial**.
9. **Mural 3D inclinado de Avaliações (espelho exato do Larp Bots):** 4 colunas verticais rolando infinitamente para cima com `perspective(1000px) rotateX(13deg) rotateY(-6deg) rotate(6deg)`, máscara fade nas bordas, pausa no hover e brilho rosa ao passar o mouse. (Deixar sinalizado até substituir por depoimentos reais.)
10. **Configurador de Planos & Adicionais** embutido.
11. **FAQ em acordeão (`<details>`)** explicando venda/integração, edição via Painel ADM, transparência `Em validação`/`Em breve` e uso da IA `!obsessed`.
12. **CTA Final + Rodapé completo** com aviso de não afiliação ao Discord Inc.

### 4.2. Aba `Funções`
- Grid completo dos 8 sistemas com badges transparentes (`Ativo`, `Novo`, `Em validação`, `Em breve`).
- **Demo interativa da IA `!obsessed`** em mock de chat do Discord (`Mr Psycho` pedindo organização de canais -> resposta `Obsessed 4PP APP` com plano em 3 passos e botões `Aprovar plano`, `Cancelar`, `Resetar` alterando status ao vivo).
- 3 cards visuais com as artes originais: **Bar Pandemonium** (`!bar`, Shot Trick, 10 tricks, 88 animações, 12 bebidas, níveis 1–5), **VoiceMaster** (`Em validação`, 10 botões) e **Last.fm & Anti-Raid** (`Em breve`).

### 4.3. Aba `Serviços` (Serviços de integração de bot)
- 6 cards: `Instalação & Configuração Completa`, `Bot Exclusivo Sob Medida`, `Integração de APIs & Webhooks`, `Painéis Components V2 & Tickets`, `Migração de Bots & Estrutura`, `Hospedagem & Manutenção 24/7`.
- Comparativo lado a lado: **Obsessed 4PP (Assinatura)** vs **Integração & Bot Exclusivo**.
- Botão `Solicitar serviço →` gera resumo pronto para abrir ticket no Discord.

### 4.4. Aba `Planos` (Configurador estilo larpbots.com — VALORES ATUALIZADOS!)
- **Seletor de produto (troca toda a cor de destaque do configurador!):**
  1. **`Bot Obsessed 4PP`** (destaque rosa `#ff5c8a` / `#e11d74`):
     - **Mensal:** `Sob consulta` (`1 mês`)
     - **Trimestral:** `Sob consulta` (`3 meses`)
     - **Anual:** `Sob consulta` (`12 meses` — badge **`Economize Sob consulta`**)
     - Adicionais opcionais (checkbox, pagamento único — ajustar valores se desejar):
       - `Bar Pandemonium + Economia V2` (`+Sob consulta`)
       - `Painéis Ticket & Parceria V2` (`+Sob consulta`)
       - `Módulo IA com Memória` (`+Sob consulta`)
       - `Setup Música & VoiceMaster*` (`+Sob consulta`, aviso `*em validação`)
  2. **`Integração & Bot Custom`** (destaque violeta `#c084fc` / `#7c3aed`):
     - Modalidades: `Setup Express` (`Sob consulta`), `Integração API` (`Sob consulta`), `Bot Exclusivo` (`Sob consulta`)
     - Adicionais: `Migração de cargos e logs`, `Landing Page / Painel Web`, `Hospedagem gerenciada 24/7`, `Suporte prioritário San & Mr Psycho`.
- Cálculo de total ao vivo + botão `Solicitar por R$ XX,XX →` abrindo modal com resumo formatado copiável (e link direto para ticket no Discord).

### 4.5. Aba `Developers` (San e Mr Psycho) + `Painel ADM`
- **Sincronização automática com Discord (usar `06_SCRIPT_SYNC_DISCORD.js`):**
  - Buscar perfis reais dos IDs `1495422398122692891` (**San**) e `1321935635631837208` (**Mr Psycho**) priorizando: (1) `./founders.json` gerado pelo próprio bot Obsessed 4PP (recomendado para status/presença real), (2) API pública `https://japi.rest/discord/v1/user/{id}` (avatar, banner, global_name, username, clan badge, Nitro e data de criação), (3) `https://api.lanyard.rest/v1/users/{id}` opcional para presença online/idle/dnd, e (4) cache `localStorage` (30 min) + fallback local seguro.
  - Exibir link direto `https://discord.com/users/{id}`, badge do clã (`𝐉𝐊` / `Mr`), badge `NITRO` (quando aplicável), pill `ID: ...` e banner do perfil no topo do card.
  - Permitir que o **Painel ADM** sobrescreva nome, foto, cor da aura, status e biografia quando San ou Mr Psycho desejarem customizar além do Discord (com botão `Ressincronizar Discord`).
- Dois cards principais com **bolha de perfil** animada:
  - Anel cônico neon giratório (`conic-gradient`) + anel tracejado externo em contra-rotação.
  - Ponto de status dinâmico (`Online`, `Ausente`, `Não perturbe`, `Invisível`).
  - Exibe: Nome de exibição, `@handle`, badge `DEV`, cargo/função, frase curta/status, **biografia**, tags de especialidades, contato Discord e botão `Editar perfil ADM`.
- **Painel de Acesso ADM (modal/painel protegido):**
  - Permite que **San** e **Mr Psycho** modifiquem **foto/bolha de perfil (upload de arquivo local ou URL)**, botão `Usar padrão`, **cor da aura da bolha** (color picker + swatches), **nome**, **@handle**, **cargo**, **status**, **frase curta**, **biografia (com contador até 280 chars)**, **especialidades** e **contato Discord**.
  - **Prévia ao vivo** do card ao lado do formulário antes de salvar.
  - Segunda aba dentro do ADM: **Gerenciar Contribuidores** (adicionar, editar e remover contribuidores).
  - **Persistência em produção** (escolha uma):
    - **Opção A (Recomendada para GitHub Pages):** Supabase (Auth + Postgres + Storage para upload de avatar, usando o schema de `05_ESTRUTURA_SUPABASE_ADM.sql` com RLS restrito aos 2 UIDs de San e Mr Psycho).
    - **Opção B:** Backend próprio Node.js/Express + MongoDB + Discord OAuth2 validando apenas os IDs Discord de San e Mr Psycho.
    - **Opção C (Somente estático):** `config.json` no repositório + botão no ADM para exportar/copiar o JSON atualizado.
  - **Nunca** deixe senhas reais hardcoded no código front-end de produção; em modo demo local use apenas aviso explícito de demonstração.

### 4.6. Aba `Contribuidores`
- Destaque principal da **Parceira Oficial: HackTheWorld** com o banner 16:9 oficial.
- Grid dinâmico (gerenciável no Painel ADM) contendo: `HackTheWorld`, `MCB - Taverna MisTer`, `Plataforma K`, `Swy`, `D J.J` e card aberto `Sua vaga aqui` (+ novos adicionados via ADM).
- Card CTA `Quero contribuir →`.

### 4.7. Aba `Comandos`
- Consome `comandos.json` real (134 comandos: 131 prefixo / 100 slash).
- Busca instantânea, abas `Slash` / `Prefixo !`, filtros por categoria, linhas expansíveis em `<details>` mostrando sintaxe de uso, cooldown, permissões do bot e botão `Copiar uso`.
- Corrigir o `gif1.gif` 404 na navbar.

====================================================================
5. ANIMAÇÕES "ULTRA" OBRIGATÓRIAS
====================================================================
1. **Canvas de partículas constelação (`#obsParticles`)** flutuando e conectando linhas sutis rosa/violeta, reagindo suavemente ao mouse e adaptando opacidade no Dark/Light.
2. **Blueprint grid animado** deslizando suavemente em loop (`obsGridDrift`).
3. **2 Aurora Orbs desfocados** flutuando ao fundo (`obsAuroraA`, `obsAuroraB`).
4. **Barra neon de progresso de scroll** (`#scrollProgress`) no topo da janela.
5. **Cursor glow halo** (`#cursorGlow`) seguindo o ponteiro via `requestAnimationFrame` lerp (desativado em touch).
6. **Shimmer de gradiente animado** em palavras-chave do H1 (`.obs-text-shimmer`).
7. **Botões primários** com gradiente em movimento e varredura diagonal de luz (`obsBtnSheen`).
8. **Palco orbital do Hero** com 3 anéis, nós brilhantes, 2 ondas de radar expansivas (`obsRadar`), parallax e micro-cards flutuando defasados.
9. **Banner diagonal sheen** (`obsBannerSheen`).
10. **Contadores roll-up animados** nas estatísticas (`easeOutCubic`).
11. **Tilt 3D + Spotlight radial seguidor do mouse** em todos os `.obs-card` (remover `transition-delay` após reveal para o hover ficar instantâneo a 60fps!).
12. **Scroll reveal escalonado** via `IntersectionObserver` (`opacity`, `translateY`, `scale`, `blur`).
13. **Trilho luminoso duplo** (`Como funciona`) + beacon ping (`obsPingDot`).
14. **Bolhas dos Developers** com `conic-gradient` giratório + tracejado em contra-rotação.
15. **Mural 3D inclinado** infinito pausável no hover + marquee infinito de servidores.
16. **Ripple wave rosa** ao clicar em botões.
17. **Acessibilidade:** `@media (prefers-reduced-motion: reduce)` deve desligar animações contínuas, canvas e cursor halo, mantendo tudo imediatamente visível.

====================================================================
6. QUALIDADE, SEGURANÇA E ENTREGA
====================================================================
- Totalmente responsivo (de `360px` mobile até `1440px+` desktop).
- Escapar todo conteúdo dinâmico salvo pelo Painel ADM (prevenção de XSS) e validar URLs de imagem (`https://` ou `data:image/` apenas).
- Sem erros de console, sem imagens quebradas (0 erros 404).
- Meta tags SEO / Open Graph configuradas para "Obsessed Service Discord".
- Entregar estrutura limpa de arquivos (`index.html`, `comandos.html`, `styles.css`, `app.js`, `assets/`, `comandos.json`, `ranking.json`, `README.md` com instruções de deploy no GitHub Pages e configuração do ADM).
```
