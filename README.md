<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg" />
  <img src="./assets/hero-dark.svg" alt="Lasckuer — Local-First Dev Tools, AI-IDE & Windows Craft" width="100%" />
</picture>

<br />

🌐 **Русский** · [English](./README.en.md)

<p>
  <a href="https://github.com/Lasckuer?tab=repositories"><img src="https://img.shields.io/badge/projects-5%20public%20tools-38BDF8?style=flat-square&labelColor=0F172A" alt="Public Tools" /></a>
  <a href="https://github.com/Lasckuer/antigravity-multi-language/stargazers"><img src="https://img.shields.io/github/stars/Lasckuer/antigravity-multi-language?label=flagship%20stars&style=flat-square&color=FACC15&labelColor=0F172A" alt="Flagship Stars" /></a>
  <img src="https://img.shields.io/badge/telemetry%20%7C%20bloat-0%20%7C%200-22C55E?style=flat-square&labelColor=0F172A" alt="0 Telemetry, 0 Bloat" />
  <img src="https://img.shields.io/badge/location-Kazakhstan-818CF8?style=flat-square&labelColor=0F172A" alt="Kazakhstan" />
  <img src="https://img.shields.io/badge/open%20source-MIT-22C55E?style=flat-square&labelColor=0F172A" alt="MIT License" />
</p>

<p>
  Привет, я <b>Lasckuer</b> (<code>@Lasckk</code>). Делаю лёгкие локальные инструменты для разработчиков, <b>AI-IDE</b>, <b>Windows</b> и эфирного софта.<br />
  Люблю чистую архитектуру, нативный UX, ноль фоновой телеметрии и понятный откат в одну команду.
</p>

[**Проекты**](#-избранные-проекты) · [**0-CDP Кокпит**](#-0-cdp-github-cockpit) · [**Стек**](#-технологический-стек) · [**Снимок профиля**](#-снимок-разработчика)

</div>

<br />

| Local-First | 0 Telemetry · 0 Bloat | SHA-256 & Clean Rollback | Native Craft |
| :---: | :---: | :---: | :---: |
| **Всё работает локально**<br><sub>Без облачных аккаунтов, демонов и открытых портов</sub> | **Минимальный вес**<br><sub>`0` сетевых вызовов в UI · ~215 КБ бинарники</sub> | **Доверие через проверку**<br><sub>`SHA256SUMS.txt` · автобэкап · заводской откат</sub> | **Как часть самой системы**<br><sub>Нативные настройки IDE, Win32 DWM, Dark & Light</sub> |

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/divider-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/divider-light.svg" />
  <img src="./assets/divider-dark.svg" alt="" width="100%" />
</picture>

## 🚀 Избранные проекты

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🌍 <a href="https://github.com/Lasckuer/antigravity-multi-language">antigravity-multi-language</a></h3>
      <p>
        <a href="https://github.com/Lasckuer/antigravity-multi-language/releases"><img src="https://img.shields.io/github/v/release/Lasckuer/antigravity-multi-language?label=release&style=flat-square&color=38BDF8&labelColor=0F172A" alt="Release" /></a>
        <a href="https://github.com/Lasckuer/antigravity-multi-language/stargazers"><img src="https://img.shields.io/github/stars/Lasckuer/antigravity-multi-language?style=flat-square&color=FACC15&labelColor=0F172A" alt="Stars" /></a>
        <a href="https://github.com/biTQ-m/awesome-antigravity-plugins#language-packs--rtl-layout"><img src="https://img.shields.io/badge/Awesome-Plugins-818CF8?style=flat-square&labelColor=0F172A" alt="Awesome Antigravity Plugins" /></a>
      </p>
      <p>
        <b>19-язычный локализатор и визуально-охранный пакет для Google Antigravity 2.0</b> <i>(ранее <code>antigravity-ru</code>)</i>.
      </p>
      <p>
        Нативная интеграция в 7 официальных вкладок Настроек, 7 светлых и тёмных оптических тем, живые фоны (Нейро-матрица), <b>0-CDP кокпит контекста + 30-дн. Heatmap</b>, Секрет-щит, Шторка приватности и <b>Boot Fuse</b> на 25 изолированных модулей.
      </p>
      <sub><code>JavaScript</code> · <code>Electron</code> · <code>Win / macOS / Linux</code> · <code>MIT</code></sub>
    </td>
    <td width="50%" valign="top">
      <h3>✨ <a href="https://github.com/Lasckuer/antigravity-studio">antigravity-studio</a></h3>
      <p>
        <a href="https://github.com/Lasckuer/antigravity-studio/releases"><img src="https://img.shields.io/github/v/release/Lasckuer/antigravity-studio?label=release&style=flat-square&color=818CF8&labelColor=0F172A" alt="Release" /></a>
        <img src="https://img.shields.io/badge/CDP%20%7C%20telemetry-0%20%7C%200-22C55E?style=flat-square&labelColor=0F172A" alt="0 CDP" />
        <img src="https://img.shields.io/badge/license-MIT-22C55E?style=flat-square&labelColor=0F172A" alt="MIT" />
      </p>
      <p>
        <b>Чистый пакет кастомизации, телеметрии и безопасности для Google Antigravity 2.x</b> — без вмешательства во встроенные языки IDE.
      </p>
      <p>
        7 оптических тем, 6 процедурных фонов + локальные PNG/GIF/MP4, <b>0-CDP Context &amp; Token Cockpit</b>, Secret Guard, AI Command Shield, Turn Minimap, Live Code Preview (<code>👁</code>) и Quick Chips + Scratchpad в компактном 3-файловом ASAR-патче.
      </p>
      <sub><code>JavaScript</code> · <code>Electron</code> · <code>Canvas2D</code> · <code>MIT</code></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🪟 <a href="https://github.com/Lasckuer/ReWin">ReWin</a></h3>
      <p>
        <a href="https://github.com/Lasckuer/ReWin/releases"><img src="https://img.shields.io/github/v/release/Lasckuer/ReWin?label=release&style=flat-square&color=5B8DEF&labelColor=0F172A" alt="Release" /></a>
        <img src="https://img.shields.io/badge/size-~215%20KB%20·%201%20EXE-34D399?style=flat-square&labelColor=0F172A" alt="215 KB" />
        <img src="https://img.shields.io/badge/license-MIT-22C55E?style=flat-square&labelColor=0F172A" alt="MIT" />
      </p>
      <p>
        <b>Снимок твоей Windows в один файл <code>.rewin.json</code>. Переустановка — за один клик.</b>
      </p>
      <p>
        Захватывает установленные программы (<code>winget</code> + реестр + GitHub/URL), 20 системных настроек (проводник, тема, мышь, питание), <code>git config</code>, расширения VS Code и <code>PATH</code>. На чистой Windows показывает <b>живой Diff</b>, распознаёт бинарные сигнатуры тихих установщиков и делает автобэкап.
      </p>
      <sub><code>C#</code> · <code>WPF</code> · <code>Win32 DWM</code> · <code>Zero Dependencies</code></sub>
    </td>
    <td width="50%" valign="top">
      <h3>🎛️ <a href="https://github.com/Lasckuer/vMix-ru">vMix-ru</a></h3>
      <p>
        <a href="https://github.com/Lasckuer/vMix-ru/releases"><img src="https://img.shields.io/github/v/release/Lasckuer/vMix-ru?label=release&style=flat-square&color=EF4444&labelColor=0F172A" alt="Release" /></a>
        <img src="https://img.shields.io/badge/vMix-28-10B981?style=flat-square&labelColor=0F172A" alt="vMix 28" />
        <img src="https://img.shields.io/badge/deps-0-38BDF8?style=flat-square&labelColor=0F172A" alt="Zero Deps" />
      </p>
      <p>
        <b>Профессиональная русская локализация для vMix 28</b> — вычитанная эфирная терминология без «Автобусного миксера» и «Тавровой стали».
      </p>
      <p>
        <b>1 254 проверенные строки</b> и <b>897 исправлений</b> штатного словаря <code>ru.txt</code>. Установка в 1 команду PowerShell с проверкой <code>SHA256SUMS.txt</code>, без патча бинарников и с автобэкапом <code>ru.original.bak</code>.
      </p>
      <sub><code>PowerShell</code> · <code>Broadcast</code> · <code>Windows 10/11</code> · <code>MIT</code></sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <h3>🎨 <a href="https://github.com/Lasckuer/pitersky-paint">Питерский Paint (pitersky-paint)</a> &nbsp;·&nbsp; <a href="https://piterskypaint.lkserv.ru">piterskypaint.lkserv.ru ↗</a></h3>
      <p>
        <a href="https://piterskypaint.lkserv.ru"><img src="https://img.shields.io/badge/live-piterskypaint.lkserv.ru-E63946?style=flat-square&labelColor=0F172A" alt="Live Site" /></a>
        <img src="https://img.shields.io/badge/frames-Full%20HD%201080p-F5B82E?style=flat-square&labelColor=0F172A" alt="1080p" />
        <img src="https://img.shields.io/badge/backend-0%20%7C%20static-7C4DFF?style=flat-square&labelColor=0F172A" alt="Zero Backend" />
      </p>
      <p>
        <b>Фанатский архив рисунков Юлика и Антона Власова в 1080p</b> с точными таймкодами YouTube, поиском, тегами и двумя темами («Ночная студия» ↔ «Холст Paint»). Внутри — CLI-пайплайн на <code>Node.js</code> + <code>yt-dlp</code> + <code>ffmpeg</code>, который сканирует часовые видео за ~10 секунд и вырезает Full HD кадры напрямую из потока без скачивания гигабайтов.
      </p>
      <sub><code>JavaScript</code> · <code>HTML / CSS</code> · <code>yt-dlp</code> · <code>ffmpeg</code> · <code>GitHub Pages</code></sub>
    </td>
  </tr>
</table>

<br />

## 📊 0-CDP GitHub Cockpit

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/cockpit-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/cockpit-light.svg" />
  <img src="./assets/cockpit-dark.svg" alt="Lasckuer 0-CDP GitHub Cockpit" width="100%" />
</picture>

<sub><i>Собственный локальный HUD без сторонних Vercel-виджетов статистики: SVG-кокпит ежедневно пересобирается скриптом <a href="./scripts/update-cockpit.mjs"><code>scripts/update-cockpit.mjs</code></a> (0 npm-зависимостей) через <a href="./.github/workflows/update-cockpit.yml">GitHub Actions</a>.</i></sub>

</div>

<br />

## 🛠️ Технологический стек

| Направление | Инструменты |
| :--- | :--- |
| **Языки** | ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=0F172A) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![C#](https://img.shields.io/badge/C%23-512BD4?style=flat-square&logo=dotnet&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) ![PowerShell](https://img.shields.io/badge/PowerShell-5391FE?style=flat-square&logo=powershell&logoColor=white) |
| **Desktop & AI-IDE** | ![Electron](https://img.shields.io/badge/Electron-47848F?style=flat-square&logo=electron&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![.NET](https://img.shields.io/badge/.NET%20%2F%20WPF-512BD4?style=flat-square&logo=dotnet&logoColor=white) ![Win32](https://img.shields.io/badge/Win32%20DWM%20API-0078D4?style=flat-square&logo=windows11&logoColor=white) ![LLM Tools](https://img.shields.io/badge/AI%20%2F%20LLM%20Tooling-0EA5E9?style=flat-square&logo=google&logoColor=white) |
| **Web & Media** | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![SVG](https://img.shields.io/badge/Canvas2D%20%2F%20SVG-818CF8?style=flat-square) ![FFmpeg](https://img.shields.io/badge/FFmpeg-007808?style=flat-square&logo=ffmpeg&logoColor=white) ![yt-dlp](https://img.shields.io/badge/yt--dlp-EF4444?style=flat-square) |
| **Инфраструктура** | ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white) ![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white) ![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white) ![SHA-256](https://img.shields.io/badge/SHA--256%20%26%20CSP-10B981?style=flat-square) |

<br />

## 📦 Снимок разработчика

<details>
<summary><b><code>$ cat ~/.lasckuer/profile.rewin.json</code> — развернуть локальный манифест окружения и правил</b></summary>

```jsonc
{
  "schema": "lasckuer.profile.v2",
  "handle": "Lasckuer",
  "alias": "Lasckk",
  "region": "Kazakhstan (UTC+5)",
  "invariants": {
    "telemetry": false,
    "backgroundDaemons": 0,
    "openLocalPorts": 0,
    "integrityCheck": "SHA256SUMS.txt",
    "rollback": "1-command factory restore",
    "isolation": "Boot Fuse + strict CSP"
  },
  "activeWorkspaces": [
    "antigravity-multi-language (19 locales · 25 modules · 0-CDP)",
    "antigravity-studio (themes · token cockpit · secret guard)",
    "ReWin (215 KB single-EXE Windows snapshot & live diff)",
    "vMix-ru (1 254 verified broadcast lines · 0 deps)",
    "pitersky-paint (1080p stream-extracted static gallery)"
  ],
  "philosophy": "If a tool needs an account, 400 MB of Electron RAM, or a cloud sync just to tweak local software — rewrite it clean."
}
```

</details>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/divider-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/divider-light.svg" />
  <img src="./assets/divider-dark.svg" alt="" width="100%" />
</picture>

<div align="center">

<sub>
  Нашли баг, есть идея для нового инструмента или хотите предложить PR? Открывайте Issue в любом из репозиториев.<br />
  <a href="https://github.com/Lasckuer?tab=repositories"><b>Все репозитории</b></a> ·
  <a href="https://github.com/Lasckuer/antigravity-multi-language/issues"><b>Antigravity Issues</b></a> ·
  <a href="https://github.com/Lasckuer/ReWin"><b>ReWin</b></a> ·
  <a href="https://piterskypaint.lkserv.ru"><b>Питерский Paint</b></a>
</sub>

</div>
