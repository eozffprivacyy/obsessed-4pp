/**
 * Obsessed Service Discord — Script de Sincronização dos Perfis dos Fundadores
 * IDs oficiais:
 *   - San: 1495422398122692891
 *   - Mr Psycho: 1321935635631837208
 *
 * Ordem de prioridade (mais confiável -> fallback):
 *   1. ./founders.json (opcional — gerado pelo próprio bot Obsessed 4PP com presença real!)
 *   2. https://japi.rest/discord/v1/user/{id} (avatar, banner, global_name, username, clan, NITRO)
 *   3. https://api.lanyard.rest/v1/users/{id} (presença/status online-idle-dnd se opt-in no Lanyard)
 *   4. Cache local (localStorage) + snapshot padrão seguro
 */

export const FOUNDER_IDS = {
  san: "1495422398122692891",
  zff: "1321935635631837208"
};

const CACHE_KEY = "obsessed_founders_discord_sync_v1";
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutos

export const FOUNDER_FALLBACKS = {
  san: {
    id: "san",
    discordId: FOUNDER_IDS.san,
    name: "𝐌͟ʀ S̷an Ϟ / Jokerzin !",
    handle: "@san_oficial",
    avatarUrl: "https://cdn.discordapp.com/avatars/1495422398122692891/08e1688dc252c6e1aa28ce35031e0379.png?size=256",
    bannerUrl: "https://cdn.discordapp.com/banners/1495422398122692891/a_4ef6dee3c87782a0ba9329e3b62e77d5.gif?size=512",
    clanTag: "𝐉𝐊",
    clanBadgeUrl: "https://cdn.discordapp.com/clan-badges/1483519604600082575/e0fb315519bcb35d53e4ac4fb5b81b8c.png?size=32",
    nitro: true,
    createdAt: "19/04/2026",
    status: "online",
    auraColor: "#a855f7"
  },
  zff: {
    id: "zff",
    discordId: FOUNDER_IDS.zff,
    name: "⏣ 𝐌ʀ 𝐏𝐬𝐲𝐜𝐡𝐨 - 滅-𝐙𝐟𝐟",
    handle: "@eozffprivacy",
    avatarUrl: "https://cdn.discordapp.com/avatars/1321935635631837208/34f81119744c45e0d643af70635dae9f.png?size=256",
    bannerUrl: "",
    clanTag: "Mr",
    clanBadgeUrl: "https://cdn.discordapp.com/clan-badges/1532160310880768211/03265d08e992400057e83d993438ca96.png?size=32",
    nitro: false,
    createdAt: "26/12/2024",
    status: "dnd",
    auraColor: "#ff5c8a"
  }
};

function formatDatePtBr(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("pt-BR");
}

function buildClanBadgeUrl(clan) {
  if (!clan?.identity_guild_id || !clan?.badge) return "";
  return `https://cdn.discordapp.com/clan-badges/${clan.identity_guild_id}/${clan.badge}.png?size=32`;
}

function isSafeMediaUrl(url) {
  return typeof url === "string" && /^https:\/\/cdn\.discordapp\.com\//.test(url);
}

async function fetchJsonWithTimeout(url, timeoutMs = 5000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchSingleFounder(key, discordId) {
  const base = { ...FOUNDER_FALLBACKS[key] };

  // Fonte 1: japi.rest (avatar, banner, global_name, username, clan, NITRO)
  try {
    const japi = await fetchJsonWithTimeout(`https://japi.rest/discord/v1/user/${discordId}`);
    const d = japi?.data;
    if (d) {
      base.name = d.global_name || d.username || base.name;
      base.handle = d.username ? `@${d.username}` : base.handle;
      if (isSafeMediaUrl(d.avatarURL)) base.avatarUrl = `${d.avatarURL}?size=256`;
      if (isSafeMediaUrl(d.bannerURL)) base.bannerUrl = d.bannerURL;
      if (d.clan?.tag) base.clanTag = d.clan.tag;
      const badge = buildClanBadgeUrl(d.clan);
      if (badge) base.clanBadgeUrl = badge;
      if (Array.isArray(d.public_flags_array)) {
        base.nitro = d.public_flags_array.includes("NITRO");
      }
      if (d.createdAt) base.createdAt = formatDatePtBr(d.createdAt);
      base.syncedFrom = "japi.rest";
      base.syncedAt = new Date().toISOString();
    }
  } catch (_) {
    // mantém fallback local sem quebrar a página
  }

  // Fonte 2 (opcional): presença real via Lanyard (funciona se o usuário entrar no servidor Lanyard)
  try {
    const lan = await fetchJsonWithTimeout(`https://api.lanyard.rest/v1/users/${discordId}`, 3500);
    if (lan?.success && lan?.data?.discord_status) {
      base.status = lan.data.discord_status;
      base.presenceSource = "lanyard";
    }
  } catch (_) {
    // ignora 404 caso não utilize Lanyard
  }

  return base;
}

export async function syncDiscordFounders({ force = false, botJsonUrl = "./founders.json" } = {}) {
  // 1. Tenta founders.json gerado pelo próprio bot Obsessed 4PP (se existir)
  if (botJsonUrl) {
    try {
      const botData = await fetchJsonWithTimeout(botJsonUrl, 3000);
      if (botData?.san && botData?.zff) {
        return {
          san: { ...FOUNDER_FALLBACKS.san, ...botData.san, syncedFrom: "founders.json" },
          zff: { ...FOUNDER_FALLBACKS.zff, ...botData.zff, syncedFrom: "founders.json" }
        };
      }
    } catch (_) {
      // segue para cache / japi.rest
    }
  }

  // 2. Cache local válido
  if (!force) {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (cached?.ts && Date.now() - cached.ts < CACHE_TTL_MS && cached.data?.san && cached.data?.zff) {
        return cached.data;
      }
    } catch (_) {}
  }

  // 3. Consulta paralela para San e Mr Psycho
  const [san, zff] = await Promise.all([
    fetchSingleFounder("san", FOUNDER_IDS.san),
    fetchSingleFounder("zff", FOUNDER_IDS.zff)
  ]);

  const result = { san, zff };
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: result }));
  } catch (_) {}

  return result;
}

// Exemplo de uso rápido:
// import { syncDiscordFounders } from "./06_SCRIPT_SYNC_DISCORD.js";
// const founders = await syncDiscordFounders();
// console.log(founders.san, founders.zff);
