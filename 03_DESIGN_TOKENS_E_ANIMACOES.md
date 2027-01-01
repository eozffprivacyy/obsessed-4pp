# Design Tokens & Especificação de Animações Ultra

## 1. Paleta Dark (Padrão — Obsessed 4PP / Femme Soule)

| Token | Valor | Uso |
|---|---|---|
| `--o-bg` | `#070709` | Fundo principal |
| `--o-bg-2` | `#0d0d11` | Bandas alternadas e inputs |
| `--o-card` | `#121217` | Superfície de cards |
| `--o-glass` | `rgba(16, 16, 22, 0.78)` | Navbar e mini-cards flutuantes |
| `--o-fg` | `#f6f6f8` | Texto principal |
| `--o-muted` | `#a1a1b0` | Texto secundário |
| `--o-border` | `rgba(255, 255, 255, 0.09)` | Bordas neutras |
| `--o-border-accent` | `rgba(255, 92, 138, 0.34)` | Bordas de destaque rosa |
| `--o-primary` | `#ff5c8a` | Rosa neon principal |
| `--o-primary-2` | `#ff85a8` | Gradiente primário |
| `--o-primary-fg` | `#12060a` | Texto sobre botão primário |
| `--o-custom` | `#c084fc` | Destaque modo Integração & Bot Custom |
| `--o-ok` | `#5eead4` | Status `Ativo` |
| `--o-warn` | `#fbbf24` | Status `Em validação` |
| `--o-err` | `#fb7185` | Status `Erro` / `Cancelar` |

## 2. Paleta Light (Alternador Claro — Larp Bots)

| Token | Valor |
|---|---|
| `--o-bg` | `#f8f6fa` |
| `--o-bg-2` | `#f1eaf4` |
| `--o-card` | `#ffffff` |
| `--o-fg` | `#14121b` |
| `--o-muted` | `#5a5568` |
| `--o-border` | `#e5dce9` |
| `--o-primary` | `#e11d74` |
| `--o-primary-fg` | `#ffffff` |
| `--o-custom` | `#7c3aed` |

## 3. Tipografia
- Display / Headings: `Plus Jakarta Sans`, `Sora` (weights `600, 700, 800`, `letter-spacing: -0.035em`)
- Body / UI: `Inter`, `Manrope` (weights `400, 500, 600, 700`)
- Código / Comandos: `ui-monospace`, `SFMono-Regular`, `Menlo`, `Consolas`

## 4. Catálogo de Animações Ultra (GPU-Accelerated)

1. **`obsParticles` (`<canvas>`)**: 28 partículas (mobile) / 52 (desktop), cores rosa/violeta/pérola, linhas de conexão `< 115px`, interação suave com mouse, opacidade reduzida no tema Claro.
2. **`obsGridDrift`**: grade blueprint `40x40px` deslizando em diagonal (`18s linear infinite`).
3. **`obsAuroraA` / `obsAuroraB`**: 2 orbes gigantes `blur(95px)` flutuando ao fundo (`16s` / `20s`).
4. **`#scrollProgress`**: barra neon `3px` fixa no topo acompanhando `window.scrollY`.
5. **`#cursorGlow`**: halo radial suave com interpolação `lerp 0.12` via `requestAnimationFrame` (desativado em touch).
6. **`obsShimmerText`**: gradiente em movimento no título principal (`5s linear infinite`).
7. **`obsGradPan` + `obsBtnSheen`**: gradiente fluido e faixa diagonal brilhante nos botões primários.
8. **Palco Orbital Hero**: `obsSpin` (24s), `obsSpinRev` (18s), 2 ondas `obsRadar` (3.6s), `obsFloat` / `obsFloatAlt` / `obsFloatSlow` defasados + mouse parallax.
9. **`obsBannerSheen`**: reflexo de vidro cruzando o banner oficial Femme Soule.
10. **Roll-up Counters**: animação `easeOutCubic` de `1150ms` para `2`, `134`, `99,9%`, `24/7`.
11. **3D Tilt + Spotlight em `.obs-card`**: radial gradient `--mx`/`--my` + `perspective(820px) rotateX/Y` com spring-back; limpar `transition-delay` após `obs-settled` para manter hover instantâneo!
12. **`IntersectionObserver` Reveal**: entrada escalonada (`opacity`, `translateY(22px)`, `scale(0.975)`, `blur(5px) -> 0`).
13. **`obsRailBeam` duplo**: dois feixes neon atravessando o trilho da seção *Como funciona*.
14. **Dev Bubble Ultra**: anel `conic-gradient` giratório (`4.5s`) + anel tracejado contra-rotação (`16s`).
15. **Mural 3D + Marquee**: 4 colunas verticais em perspectiva (`pause on hover`) e faixa horizontal de servidores.
16. **`obsRippleOut`**: onda circular rosa em cliques de botão.
17. **Respeito obrigatório a `@media (prefers-reduced-motion: reduce)`**.
