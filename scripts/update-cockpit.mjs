#!/usr/bin/env node
/**
 * Zero-dependency self-hosted 0-CDP GitHub Cockpit SVG generator.
 * Queries ONLY public owned non-fork repositories via api.github.com
 * and writes assets/cockpit-dark.svg and assets/cockpit-light.svg.
 *
 * Usage:
 *   node scripts/update-cockpit.mjs
 *   node scripts/update-cockpit.mjs --seed path/to/seed.json
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ASSETS_DIR = path.join(ROOT, 'assets');
const USERNAME = process.env.GITHUB_USER || 'Lasckuer';
const TOKEN = process.env.GITHUB_TOKEN || '';

const LANG_COLORS = {
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  'C#': '#9B4F96',
  PowerShell: '#38BDF8',
  Python: '#3776AB',
  HTML: '#E34F26',
  CSS: '#6366F1',
  Shell: '#34D399',
  Batchfile: '#94A3B8',
};

const PALETTES = {
  dark: {
    bgStart: '#080C15',
    bgMid: '#0D1322',
    bgEnd: '#090D18',
    border: '#1E293B',
    headerBg: '#0A0F1C',
    panelBg: '#0C1220',
    panelBorder: '#1E293B',
    tileBg: '#10182B',
    tileBorder: '#22304A',
    title: '#F1F5F9',
    text: '#CBD5E1',
    muted: '#64748B',
    subtle: '#94A3B8',
    accentCyan: '#38BDF8',
    accentIndigo: '#818CF8',
    accentEmerald: '#34D399',
    accentAmber: '#FBBF24',
    pillBg: '#131C31',
    pillBorder: '#24324D',
    barTrack: '#162033',
    ledBg: '#0B1F1A',
    ledBorder: '#10B981',
    ledText: '#6EE7B7',
  },
  light: {
    bgStart: '#F8FAFC',
    bgMid: '#F1F5F9',
    bgEnd: '#EEF2FF',
    border: '#CBD5E1',
    headerBg: '#FFFFFF',
    panelBg: '#FFFFFF',
    panelBorder: '#CBD5E1',
    tileBg: '#F8FAFC',
    tileBorder: '#E2E8F0',
    title: '#0F172A',
    text: '#1E293B',
    muted: '#64748B',
    subtle: '#475569',
    accentCyan: '#0284C7',
    accentIndigo: '#4F46E5',
    accentEmerald: '#059669',
    accentAmber: '#D97706',
    pillBg: '#F1F5F9',
    pillBorder: '#CBD5E1',
    barTrack: '#E2E8F0',
    ledBg: '#ECFDF5',
    ledBorder: '#10B981',
    ledText: '#047857',
  },
};

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function truncate(str, maxLen) {
  if (!str) return '';
  return str.length > maxLen ? `${str.slice(0, maxLen - 1)}…` : str;
}

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toISOString().slice(0, 10);
}

async function ghFetch(url) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'lasckuer-profile-cockpit',
  };
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return res.json();
}

async function collectLiveData() {
  const allRepos = await ghFetch(
    `https://api.github.com/users/${encodeURIComponent(USERNAME)}/repos?type=owner&per_page=100&sort=pushed`
  );

  const publicRepos = allRepos.filter(
    (r) =>
      !r.private &&
      !r.fork &&
      !r.archived &&
      r.name.toLowerCase() !== USERNAME.toLowerCase()
  );

  const totalStars = publicRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

  const langTotals = {};
  const releaseMap = {};

  await Promise.all(
    publicRepos.map(async (repo) => {
      try {
        const langs = await ghFetch(repo.languages_url);
        for (const [lang, bytes] of Object.entries(langs)) {
          langTotals[lang] = (langTotals[lang] || 0) + bytes;
        }
      } catch {
        if (repo.language) {
          langTotals[repo.language] = (langTotals[repo.language] || 0) + Math.max(repo.size || 1, 1);
        }
      }

      try {
        const rel = await ghFetch(
          `https://api.github.com/repos/${encodeURIComponent(USERNAME)}/${encodeURIComponent(repo.name)}/releases/latest`
        );
        if (rel?.tag_name) {
          releaseMap[repo.name] = {
            tag: rel.tag_name,
            publishedAt: rel.published_at || repo.pushed_at,
          };
        }
      } catch {
        // Repo has no published release yet — ignore cleanly.
      }
    })
  );

  const totalBytes = Object.values(langTotals).reduce((a, b) => a + b, 0) || 1;
  const languages = Object.entries(langTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, bytes]) => ({
      name,
      pct: Math.max(0.1, Number(((bytes / totalBytes) * 100).toFixed(1))),
      color: LANG_COLORS[name] || '#64748B',
    }));

  const releases = Object.entries(releaseMap)
    .map(([repo, info]) => ({ repo, ...info }))
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  const latestRelease = releases[0]?.tag || 'MIT';

  const shipments = publicRepos
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 4)
    .map((repo) => ({
      name: repo.name,
      language: repo.language || 'Code',
      tag: releaseMap[repo.name]?.tag || formatDate(repo.pushed_at),
      stars: repo.stargazers_count || 0,
    }));

  return {
    syncedAt: new Date().toISOString().slice(0, 10),
    publicTools: publicRepos.length,
    totalStars,
    latestRelease,
    releaseCount: releases.length,
    languages,
    shipments,
  };
}

function renderCockpitSvg(data, mode) {
  const p = PALETTES[mode];
  const barWidth = 340;

  const pctSum = data.languages.reduce((s, l) => s + l.pct, 0) || 100;
  const rawWidths = data.languages.map((lang) =>
    Math.max(4, Math.round((lang.pct / pctSum) * barWidth))
  );
  const diff = rawWidths.reduce((a, b) => a + b, 0) - barWidth;
  if (rawWidths.length > 0) {
    rawWidths[0] = Math.max(4, rawWidths[0] - diff);
  }
  let cursorX = 0;
  const barSegments = data.languages
    .map((lang, idx) => {
      const segW = rawWidths[idx];
      const x = cursorX;
      cursorX += segW;
      return `<rect x="${x}" y="0" width="${segW}" height="10" fill="${esc(lang.color)}"/>`;
    })
    .join('\n        ');

  const langLegend = data.languages
    .slice(0, 6)
    .map((lang, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = col * 172;
      const y = row * 24;
      return `<g transform="translate(${x} ${y})">
          <circle cx="5" cy="6" r="4" fill="${esc(lang.color)}"/>
          <text x="16" y="10" fill="${p.text}" font-family="'Segoe UI', Inter, sans-serif" font-size="12" font-weight="600">${esc(truncate(lang.name, 13))}</text>
          <text x="156" y="10" text-anchor="end" fill="${p.muted}" font-family="'JetBrains Mono', Consolas, monospace" font-size="11.5">${esc(lang.pct.toFixed(1))}%</text>
        </g>`;
    })
    .join('\n        ');

  const shipmentRows = data.shipments
    .slice(0, 4)
    .map((item, idx) => {
      const y = idx * 33;
      const dotColor = LANG_COLORS[item.language] || p.accentCyan;
      const badgeText = item.stars > 0 ? `★ ${item.stars} · ${item.tag}` : item.tag;
      return `<g transform="translate(0 ${y})">
          <rect x="0" y="0" width="340" height="27" rx="7" fill="${p.tileBg}" stroke="${p.tileBorder}"/>
          <circle cx="14" cy="13.5" r="3.5" fill="${esc(dotColor)}"/>
          <text x="26" y="17.5" fill="${p.title}" font-family="'JetBrains Mono', Consolas, monospace" font-size="11.5" font-weight="600">${esc(truncate(item.name, 26))}</text>
          <text x="328" y="17.5" text-anchor="end" fill="${p.subtle}" font-family="'JetBrains Mono', Consolas, monospace" font-size="11">${esc(truncate(badgeText, 18))}</text>
        </g>`;
    })
    .join('\n        ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 264" width="1200" height="264" role="img" aria-label="Lasckuer 0-CDP GitHub Telemetry Cockpit (${mode})">
  <defs>
    <linearGradient id="cockpitBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.bgStart}"/>
      <stop offset="50%" stop-color="${p.bgMid}"/>
      <stop offset="100%" stop-color="${p.bgEnd}"/>
    </linearGradient>
    <linearGradient id="topAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${p.accentCyan}" stop-opacity="0"/>
      <stop offset="28%" stop-color="${p.accentCyan}" stop-opacity="0.85"/>
      <stop offset="55%" stop-color="${p.accentIndigo}" stop-opacity="0.85"/>
      <stop offset="82%" stop-color="${p.accentEmerald}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${p.accentEmerald}" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="cockpitClip">
      <rect x="1" y="1" width="1198" height="262" rx="18"/>
    </clipPath>
    <clipPath id="barClip">
      <rect x="0" y="0" width="${barWidth}" height="10" rx="5"/>
    </clipPath>
    <style>
      .led-live { animation: livePulse 2.4s ease-in-out infinite; }
      @keyframes livePulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.4; }
      }
    </style>
  </defs>

  <g clip-path="url(#cockpitClip)">
    <rect width="1200" height="264" fill="url(#cockpitBg)"/>

    <!-- Header bar -->
    <rect x="0" y="0" width="1200" height="46" fill="${p.headerBg}" fill-opacity="0.85"/>
    <line x1="0" y1="46" x2="1200" y2="46" stroke="${p.border}" stroke-width="1"/>
    <rect x="0" y="0" width="1200" height="2" fill="url(#topAccent)"/>

    <circle class="led-live" cx="28" cy="23" r="4" fill="${p.accentEmerald}"/>
    <text x="42" y="27.5" fill="${p.title}" font-family="'JetBrains Mono', Consolas, monospace" font-size="12" font-weight="700" letter-spacing="0.6">0-CDP GITHUB COCKPIT</text>
    <text x="206" y="27.5" fill="${p.muted}" font-family="'JetBrains Mono', Consolas, monospace" font-size="11.5">// self-hosted SVG · 0 third-party stats APIs</text>

    <rect x="1032" y="11" width="140" height="24" rx="6" fill="${p.ledBg}" stroke="${p.ledBorder}" stroke-opacity="0.45"/>
    <text x="1102" y="27" text-anchor="middle" fill="${p.ledText}" font-family="'JetBrains Mono', Consolas, monospace" font-size="11" font-weight="600">SYNC ${esc(data.syncedAt)}</text>

    <!-- Panel 1: Metrics -->
    <g transform="translate(24 62)">
      <rect x="0" y="0" width="352" height="182" rx="14" fill="${p.panelBg}" stroke="${p.panelBorder}"/>
      <text x="18" y="25" fill="${p.muted}" font-family="'JetBrains Mono', Consolas, monospace" font-size="10.5" font-weight="700" letter-spacing="0.9">OVERVIEW TELEMETRY</text>

      <!-- Tile 1 -->
      <rect x="16" y="38" width="154" height="60" rx="10" fill="${p.tileBg}" stroke="${p.tileBorder}"/>
      <text x="28" y="58" fill="${p.muted}" font-family="'JetBrains Mono', Consolas, monospace" font-size="10">PUBLIC TOOLS</text>
      <text x="28" y="84" fill="${p.accentCyan}" font-family="'Segoe UI', Inter, sans-serif" font-size="23" font-weight="800">${esc(data.publicTools)}</text>

      <!-- Tile 2 -->
      <rect x="182" y="38" width="154" height="60" rx="10" fill="${p.tileBg}" stroke="${p.tileBorder}"/>
      <text x="194" y="58" fill="${p.muted}" font-family="'JetBrains Mono', Consolas, monospace" font-size="10">TOTAL STARS</text>
      <text x="194" y="84" fill="${p.accentAmber}" font-family="'Segoe UI', Inter, sans-serif" font-size="23" font-weight="800">★ ${esc(data.totalStars)}</text>

      <!-- Tile 3 -->
      <rect x="16" y="108" width="154" height="60" rx="10" fill="${p.tileBg}" stroke="${p.tileBorder}"/>
      <text x="28" y="128" fill="${p.muted}" font-family="'JetBrains Mono', Consolas, monospace" font-size="10">LATEST TAG</text>
      <text x="28" y="154" fill="${p.accentIndigo}" font-family="'JetBrains Mono', Consolas, monospace" font-size="19" font-weight="700">${esc(truncate(data.latestRelease, 10))}</text>

      <!-- Tile 4 -->
      <rect x="182" y="108" width="154" height="60" rx="10" fill="${p.tileBg}" stroke="${p.tileBorder}"/>
      <text x="194" y="128" fill="${p.muted}" font-family="'JetBrains Mono', Consolas, monospace" font-size="10">TELEMETRY / CDP</text>
      <text x="194" y="154" fill="${p.accentEmerald}" font-family="'JetBrains Mono', Consolas, monospace" font-size="19" font-weight="700">0 / 0</text>
    </g>

    <!-- Panel 2: Code DNA -->
    <g transform="translate(396 62)">
      <rect x="0" y="0" width="380" height="182" rx="14" fill="${p.panelBg}" stroke="${p.panelBorder}"/>
      <text x="20" y="25" fill="${p.muted}" font-family="'JetBrains Mono', Consolas, monospace" font-size="10.5" font-weight="700" letter-spacing="0.9">CODE DNA · LANGUAGE SPECTRUM</text>

      <g transform="translate(20 42)">
        <rect x="0" y="0" width="${barWidth}" height="10" rx="5" fill="${p.barTrack}"/>
        <g clip-path="url(#barClip)">
          ${barSegments}
        </g>
      </g>

      <g transform="translate(20 68)">
        ${langLegend}
      </g>

      <line x1="20" y1="146" x2="360" y2="146" stroke="${p.tileBorder}" stroke-width="1"/>
      <text x="20" y="167" fill="${p.subtle}" font-family="'JetBrains Mono', Consolas, monospace" font-size="10.5">INVARIANTS:  SHA-256 · BOOT FUSE · CLEAN ROLLBACK</text>
    </g>

    <!-- Panel 3: Recent Shipments -->
    <g transform="translate(796 62)">
      <rect x="0" y="0" width="380" height="182" rx="14" fill="${p.panelBg}" stroke="${p.panelBorder}"/>
      <text x="20" y="25" fill="${p.muted}" font-family="'JetBrains Mono', Consolas, monospace" font-size="10.5" font-weight="700" letter-spacing="0.9">ACTIVE SHIPMENTS RADAR</text>

      <g transform="translate(20 38)">
        ${shipmentRows}
      </g>
    </g>
  </g>

  <rect x="1" y="1" width="1198" height="262" rx="18" fill="none" stroke="${p.border}" stroke-width="1.5"/>
</svg>
`;
}

async function main() {
  const seedFlagIndex = process.argv.indexOf('--seed');
  let data;

  if (seedFlagIndex !== -1 && process.argv[seedFlagIndex + 1]) {
    const seedPath = path.resolve(process.argv[seedFlagIndex + 1]);
    data = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
  } else {
    data = await collectLiveData();
  }

  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  fs.writeFileSync(path.join(ASSETS_DIR, 'cockpit-dark.svg'), renderCockpitSvg(data, 'dark'), 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'cockpit-light.svg'), renderCockpitSvg(data, 'light'), 'utf8');

  console.log(
    `Updated cockpit SVGs for ${USERNAME}: ${data.publicTools} public tools, ${data.totalStars} stars, latest ${data.latestRelease} (${data.syncedAt})`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
