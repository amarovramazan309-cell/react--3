import React, { useState, useEffect, useMemo, useRef } from "react";

// Замени этот компонент на свой существующий компонент главной страницы.
// ============================================================================
// ЕДИНЫЙ БЛОК ФОТОГРАФИЙ (PHOTOS) — легко заменить на локальные /images/...
// ============================================================================

const PHOTOS = {
  heroMountains:
    "https://e-cis.info/upload/iblock/f67/xc8golxi55tsibesg1kavl428ojv000g.jpg",
  issykKul: "https://i.ytimg.com/vi/JUWgIhYYcWk/maxresdefault.jpg",
  glaciers:
    "https://avatars.mds.yandex.net/i?id=44ba241dd2d893940929415dfb976f10f2fc088f-4614093-images-thumbs&n=13",
  arslanbob:
    "https://avatars.mds.yandex.net/i?id=840cc1f4bb4854b5e824eb98ff97e6f1f5128fcd-10414649-images-thumbs&n=13",
  jailoo:
    "https://avatars.mds.yandex.net/i?id=95d89a17bbdbf2abb4ddaa60c01fa485d92b1f1a-12542244-images-thumbs&n=13",
  snowLeopard: "https://ekogradmoscow.ru/images/0/1811/scale_120008.jpg",
  arkhar:
    "https://avatars.mds.yandex.net/i?id=8053461e4809fb22a50b119e9971524a8d08de91-5468635-images-thumbs&n=13",
  tianShanSpruce:
    "https://avatars.mds.yandex.net/i?id=fecd9cb0577c068e81a07c10b5e305e707788e03-12684404-images-thumbs&n=13",
  greigTulip:
    "https://avatars.mds.yandex.net/i?id=bb7d387c96660c93991ebbac58aafc096ef23754-5916148-images-thumbs&n=13",
  saryChelek:
    "https://avatars.mds.yandex.net/i?id=a799b5751901d21673b82ff1096573091281567a-5233239-images-thumbs&n=13",
  alaArcha:
    "https://avatars.mds.yandex.net/i?id=c1d64974b80218fb3ee233d74695c7f37e4c1b34-5488638-images-thumbs&n=13",
  karakol:
    "https://avatars.mds.yandex.net/i?id=caf34790240d72e0db46c46d760311c0af1365ac-5877187-images-thumbs&n=13",
  sonKul:
    "https://avatars.mds.yandex.net/i?id=a4a45546d21993c895a37495acbceae60698420e-7015783-images-thumbs&n=13",
  khanTengri:
    "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1600&q=80",
  bishkekClear:
    "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=80",
  bishkekSmog:
    "https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?auto=format&fit=crop&w=1600&q=80",
  glacierPast:
    "https://avatars.mds.yandex.net/i?id=f505865e8f477a46a4de25ddbb5af76a1834b4a1-13318493-images-thumbs&n=13",
  glacierNow:
    "https://avatars.mds.yandex.net/i?id=1762d9b78d32341b2631e6443434707e240db49e-5370410-images-thumbs&n=13",
  communityAction:
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1800&q=80",
  futureGreen:
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1800&q=80",
};

// ============================================================================
// ВСТРОЕННЫЕ ЧИСТЫЕ SVG-ИКОНКИ (без внешних зависимостей)
// ============================================================================

const Icons = {
  Mountain: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
      <path d="M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19" />
    </svg>
  ),
  Compass: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
  Leaf: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  ),
  Droplets: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
      <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
    </svg>
  ),
  AlertTriangle: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  Users: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  CheckCircle: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  Check: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  ArrowRight: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  ArrowLeft: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  ),
  ArrowUp: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  ),
  ChevronRight: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  ChevronLeft: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  ),
  Sparkles: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  ),
  Calculator: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="16" y1="14" x2="16" y2="18" />
      <path d="M16 10h.01" />
      <path d="M12 10h.01" />
      <path d="M8 10h.01" />
      <path d="M12 14h.01" />
      <path d="M8 14h.01" />
      <path d="M12 18h.01" />
      <path d="M8 18h.01" />
    </svg>
  ),
  MapPin: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  TrendingUp: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ),
  Sun: ({ className = "w-6 h-6" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  ),
  Trees: ({ className = "w-6 h-6" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M10 10v.2A3 3 0 0 1 8.9 16v0H5v0h0a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" />
      <path d="M7 16v6" />
      <path d="M13 19v3" />
      <path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" />
    </svg>
  ),
  Recycle: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
      <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
      <path d="m14 16-3 3 3 3" />
      <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
      <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
      <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
    </svg>
  ),
  Award: ({ className = "w-6 h-6" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  ),
  FileText: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  Copy: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  Download: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  X: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  RotateCcw: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="1 4 1 10 7 10" />
      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
    </svg>
  ),
  Flame: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  ),
  Car: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  ),
  ShoppingBag: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  ),
  Eye: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  HeartHandshake: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08v0c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" />
    </svg>
  ),
  Info: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
  ShieldAlert: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  Camera: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  ),
  Maximize: ({ className = "w-4 h-4" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  ),
  Sliders: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="4" y1="21" x2="4" y2="14" />
      <line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" />
      <line x1="20" y1="12" x2="20" y2="3" />
      <line x1="1" y1="14" x2="7" y2="14" />
      <line x1="9" y1="8" x2="15" y2="8" />
      <line x1="17" y1="16" x2="23" y2="16" />
    </svg>
  ),
  Activity: ({ className = "w-5 h-5" }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
};

// ============================================================================
// КОМПОНЕНТ SMARTIMAGE (безопасная загрузка фото + красивый SVG/CSS fallback)
// ============================================================================

const SmartImage = ({
  src,
  alt,
  className = "",
  fallbackGradient = "from-emerald-900 via-teal-900 to-slate-900",
  label,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${fallbackGradient} flex items-center justify-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 800 320"
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,320 L0,210 L170,115 L330,195 L510,75 L680,175 L800,120 L800,320 Z"
            fill="#ffffff"
          />
          <path
            d="M0,320 L0,255 L240,185 L440,250 L640,155 L800,225 L800,320 Z"
            fill="#a7f3d0"
          />
        </svg>
        {label && (
          <span className="relative z-10 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md text-white/90 text-xs font-bold border border-white/15">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

// ============================================================================
// НАВИГАЦИОННАЯ КАРТА САЙТА (5 СТРАНИЦ)
// ============================================================================

const PAGES_CONFIG = [
  {
    id: "home",
    step: "01",
    shortLabel: "Главная",
    label: "Главная",
    teaser:
      "Панорама Тянь-Шаня, 4 природные зоны, фотогалерея КР и зелёная экономика",
    icon: Icons.Compass,
  },
  {
    id: "nature",
    step: "02",
    shortLabel: "Природа",
    label: "Природа",
    teaser:
      "Интерактивная карта заповедников КР и каталог Красной книги с фото",
    icon: Icons.Mountain,
  },
  {
    id: "challenges",
    step: "03",
    shortLabel: "Вызовы",
    label: "Вызовы",
    teaser:
      "Слайдер «Было / Стало», анализ смога и ледников, калькулятор эко-следа",
    icon: Icons.AlertTriangle,
  },
  {
    id: "society",
    step: "04",
    shortLabel: "Общество",
    label: "Общество",
    teaser: "Экоинициативы КР, карта сдачи вторсырья и викторина из 8 вопросов",
    icon: Icons.Users,
  },
  {
    id: "action",
    step: "05",
    shortLabel: "Действуй",
    label: "Действуй",
    teaser:
      "Трекер эко-привычек на неделю и генератор обращения в госорганы КР",
    icon: Icons.Leaf,
  },
];
// ============================================================================
// ДАННЫЕ ПРОЕКТА (Кыргызстан: природные зоны, карта, Красная книга, вызовы, тесты)
// ============================================================================

const ECOSYSTEMS = [
  {
    id: "issyk-kul",
    title: "Озеро Иссык-Куль",
    subtitle: "Жемчужина Тянь-Шаня",
    altitude: "1 607 м над ур. моря",
    tag: "Биосферный резерват ЮНЕСКО",
    photo: PHOTOS.issykKul,
    gradient: "from-sky-900 via-cyan-900 to-slate-950",
    description:
      "Одно из крупнейших и глубочайших высокогорных озёр мира (глубина до 668 м). Не замерзает зимой, формирует уникальный мягкий микроклимат и служит домом для десятков видов водоплавающих птиц.",
    impact:
      "Устойчивый экотуризм вокруг Иссык-Куля способен приносить стране сотни миллионов долларов ежегодно при условии сохранения чистоты воды и береговой линии.",
    stats: [
      { label: "Объём воды", value: "1 738 км³" },
      { label: "Впадает рек", value: "более 80" },
    ],
  },
  {
    id: "ak-shiyrak",
    title: "Ледники Тянь-Шаня и Ак-Шыйрак",
    subtitle: "Водонапорная башня Центральной Азии",
    altitude: "до 7 439 м (Пик Победы)",
    tag: "Стратегический водный резерв",
    photo: PHOTOS.glaciers,
    gradient: "from-indigo-950 via-blue-900 to-slate-950",
    description:
      "Горный узел Ак-Шыйрак и более 10 000 ледников Кыргызстана накапливают пресную воду, питающую реки Нарын, Чу, Талас, Сырдарью и Амударью. От их состояния зависит жизнь всего региона.",
    impact:
      "Чистая гидроэнергетика и водная дипломатия — ключевые геополитические и экономические преимущества Кыргызстана в XXI веке.",
    stats: [
      { label: "Площадь оледенения", value: "~6 500 км²" },
      { label: "Доля стока в ЦА", value: "48%" },
    ],
  },
  {
    id: "arslanbob",
    title: "Ореховые леса Арсланбоба",
    subtitle: "Крупнейший реликтовый лес планеты",
    altitude: "1 400 – 2 200 м над ур. моря",
    tag: "Природное наследие планеты",
    photo: PHOTOS.arslanbob,
    gradient: "from-emerald-950 via-green-900 to-slate-950",
    description:
      "Уникальный природный массив грецкого ореха, фисташки, алычи и яблони Сиверса в Джалал-Абадской области. Этим лесам миллионы лет, они удерживают горные склоны от оползней.",
    impact:
      "Сбор органических орехов и дикоросов, а также общинный экотуризм (CBT) обеспечивают доход тысячам местных семей без вырубки деревьев.",
    stats: [
      { label: "Площадь массива", value: "600+ тыс. га" },
      { label: "Возраст деревьев", value: "до 1 000 лет" },
    ],
  },
  {
    id: "jailoo",
    title: "Высокогорные пастбища Джайлоо",
    subtitle: "Культура кочевников и биоразнообразие",
    altitude: "2 500 – 3 800 м над ур. моря",
    tag: "Субальпийские луга",
    photo: PHOTOS.jailoo,
    gradient: "from-amber-950 via-stone-900 to-emerald-950",
    description:
      "Обширные альпийские луга Сон-Куля, Суусамыра и Алая. Здесь произрастают сотни лекарственных трав, а ротация выпаса веками поддерживала плодородие почв.",
    impact:
      "Возрождение кочевой ротации пастбищ и производство органического мёда и молочной продукции с горных джайлоо — бренд мирового уровня.",
    stats: [
      { label: "Площадь пастбищ", value: "9,1 млн га" },
      { label: "Лекарственные травы", value: "200+ видов" },
    ],
  },
];

const GALLERY_ITEMS = [
  {
    id: "g1",
    title: "Пики Центрального Тянь-Шаня",
    region: "Иссык-Кульская область • 7 010 м",
    category: "Горы и ледники",
    photo: PHOTOS.khanTengri,
    desc: "Вечные снега и ледники формируют стратегический запас пресной воды для всей Центральной Азии.",
  },
  {
    id: "g2",
    title: "Озеро Иссык-Куль на рассвете",
    region: "Прииссыккулье • 1 607 м",
    category: "Озёра",
    photo: PHOTOS.issykKul,
    desc: "Второе по величине высокогорное озеро планеты и биосферный резерват ЮНЕСКО.",
  },
  {
    id: "g3",
    title: "Реликтовые леса Арсланбоба",
    region: "Джалал-Абадская область • 1 700 м",
    category: "Леса и джайлоо",
    photo: PHOTOS.arslanbob,
    desc: "Древнейшие орехово-плодовые леса Земли, защищающие горные склоны от эрозии и селей.",
  },
  {
    id: "g4",
    title: "Ущелье Ала-Арча",
    region: "Кыргызский Ала-Тоо • 40 км от Бишкека",
    category: "Горы и ледники",
    photo: PHOTOS.alaArcha,
    desc: "Заповедный горный парк с вековыми зарослями целебной арчи и ледниками Адыгене.",
  },
  {
    id: "g5",
    title: "Высокогорное озеро Сон-Куль",
    region: "Нарынская область • 3 016 м",
    category: "Озёра",
    photo: PHOTOS.sonKul,
    desc: "Жемчужина кочевых пастбищ джайлоо и место гнездования редких перелётных птиц.",
  },
  {
    id: "g6",
    title: "Альпийские луга Суусамыра",
    region: "Чуйская область • 2 400 м",
    category: "Леса и джайлоо",
    photo: PHOTOS.jailoo,
    desc: "Бескрайние зелёные долины с сотнями видов медоносных и лекарственных трав.",
  },
];

const MAP_SPOTS = [
  {
    id: "ala-archa",
    name: "Природный парк Ала-Арча",
    region: "Чуйская область",
    coords: { x: 43, y: 24 },
    altitude: "1 600 – 4 895 м",
    area: "16 485 га",
    photo: PHOTOS.alaArcha,
    badge: "Государственный природный парк",
    description:
      "Главные зелёные лёгкие Бишкека и центр горного альпинизма. Охраняет многовековые можжевеловые леса и ледники, питающие столицу чистой водой.",
    species: "Снежный барс, козерог, тянь-шаньская арча, беркут",
  },
  {
    id: "sary-chelek",
    name: "Биосферный заповедник Сары-Челек",
    region: "Джалал-Абадская область",
    coords: { x: 25, y: 47 },
    altitude: "1 200 – 4 247 м",
    area: "23 868 га",
    photo: PHOTOS.saryChelek,
    badge: "Резерват ЮНЕСКО с 1978 г.",
    description:
      "Каскад из семи кристально чистых горных озёр в окружении орехово-плодовых и еловых лесов. Более 1 000 видов редких растений на одной территории.",
    species: "Бурый медведь, дикобраз, грецкий орех, яблоня Сиверса",
  },
  {
    id: "arslanbob",
    name: "Ореховый массив Арсланбоб",
    region: "Джалал-Абадская область",
    coords: { x: 31, y: 58 },
    altitude: "1 400 – 2 200 м",
    area: "600 000+ га",
    photo: PHOTOS.arslanbob,
    badge: "Реликтовое наследие",
    description:
      "Крупнейший естественный орехово-плодовый лес в мире. Пример того, как местные сообщества развивают экотуризм и сбор дикоросов без вреда природе.",
    species: "Реликтовый грецкий орех, фисташка, алыча, барбарис",
  },
  {
    id: "son-kul",
    name: "Заповедная зона озера Сон-Куль",
    region: "Нарынская область",
    coords: { x: 52, y: 43 },
    altitude: "3 016 м",
    area: "27 800 га (акватория)",
    photo: PHOTOS.sonKul,
    badge: "Рамсарское угодье",
    description:
      "Высокогорное тектоническое озеро в сердце Тянь-Шаня. Ключевая остановка для редких перелётных птиц и эталон традиционной кочевой культуры.",
    species: "Горный гусь, журавль-красавка, сурок, осман",
  },
  {
    id: "issyk-kul",
    name: "Биосферная территория Иссык-Куль",
    region: "Иссык-Кульская область",
    coords: { x: 74, y: 29 },
    altitude: "1 607 м",
    area: "43 100 км² (территория)",
    photo: PHOTOS.issykKul,
    badge: "Резерват ЮНЕСКО",
    description:
      "Уникальная котловина незамерзающего горного озера. Здесь действуют строгие правила защиты побережья и запрет на использование пластиковых пакетов.",
    species:
      "Лебедь-кликун, розовый фламинго (на пролёте), иссык-кульская форель",
  },
  {
    id: "khan-tengri",
    name: "Природный парк Хан-Тенгри",
    region: "Восточный Тянь-Шань",
    coords: { x: 89, y: 34 },
    altitude: "3 200 – 7 439 м",
    area: "275 800 га",
    photo: PHOTOS.khanTengri,
    badge: "Крупнейший высокогорный парк",
    description:
      "Царство вечных ледников Иныльчек, пиков Победы и Хан-Тенгри. Главный дом снежного барса и архара Марко Поло в Кыргызстане.",
    species: "Снежный барс, архар Марко Поло, манул, улар",
  },
];

const NATURE_ITEMS = [
  {
    id: 1,
    name: "Снежный барс (Илбирс)",
    latin: "Panthera uncia",
    category: "Животные",
    status: "Красная книга КР • Редкий вид",
    statusColor: "bg-rose-500/20 text-rose-200 border-rose-400/40",
    region: "Высокогорья Тянь-Шаня, Сарычат-Эрташ",
    photo: PHOTOS.snowLeopard,
    gradient: "from-slate-800 via-slate-900 to-sky-950",
    shortDesc:
      "Священный символ Кыргызстана и индикатор здоровья высокогорных экосистем.",
    fullDesc:
      "Илбирс обитает на высоте от 2 500 до 5 000 метров. В Кыргызстане насчитывается около 300–400 особей. Если в горах живёт снежный барс, значит вся пищевая цепочка — от горных трав до козерогов и сурков — находится в равновесии.",
    facts: [
      "Длина хвоста барса почти равна длине его тела (до 1 метра) — он помогает держать баланс на скалах.",
      "В 2013 году в Бишкеке принята Всемирная программа по сохранению снежного барса (GSLEP).",
      "Браконьерство на барса в КР карается крупными штрафами и уголовной ответственностью.",
    ],
  },
  {
    id: 2,
    name: "Горный баран Марко Поло (Архар)",
    latin: "Ovis ammon polii",
    category: "Животные",
    status: "Красная книга КР • Уязвимый вид",
    statusColor: "bg-amber-500/20 text-amber-200 border-amber-400/40",
    region: "Высокогорные плато Алая, Аксая и Сары-Джаза",
    photo: PHOTOS.arkhar,
    gradient: "from-amber-800 via-stone-900 to-slate-950",
    shortDesc:
      "Крупнейший дикий горный баран планеты с величественными спиральными рогами.",
    fullDesc:
      "Архар Марко Поло приспособлен к суровому климату высокогорных сыртов на высоте 3 500–4 800 метров. Эти животные играют важнейшую роль в поддержании альпийских степей и являются главной кормовой базой для снежного барса.",
    facts: [
      "Размах рогов взрослых самцов может достигать 140–160 см.",
      "Увеличенное сердце и высокий уровень гемоглобина позволяют архарам легко бегать в разреженном воздухе.",
      "Для сохранения популяции создаются трансграничные экологические коридоры.",
    ],
  },
  {
    id: 3,
    name: "Тянь-Шаньская ель (Ель Шренка)",
    latin: "Picea schrenkiana",
    category: "Растения",
    status: "Особо ценный лесной фонд КР",
    statusColor: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    region: "Терскей Ала-Тоо, Каракол, Чон-Кемин, Нарын",
    photo: PHOTOS.tianShanSpruce,
    gradient: "from-emerald-900 via-teal-950 to-slate-950",
    shortDesc:
      "Стройные высокогорные ели высотой до 50 метров, удерживающие влагу и горные склоны.",
    fullDesc:
      "Тянь-Шаньская ель формирует уникальные горные леса на высоте от 1 500 до 3 200 метров. Корневая система елей предотвращает сели и лавины, а хвоя насыщает воздух целебными фитонцидами.",
    facts: [
      "В суровых горных условиях ель Шренка растёт медленно и живёт до 300–400 лет.",
      "Один гектар елового леса способен удерживать тысячи тонн талой воды, питая горные ручьи.",
      "Вырубка тянь-шаньской ели строго запрещена природоохранным законодательством КР.",
    ],
  },
  {
    id: 4,
    name: "Тюльпан Грейга (Эндемик Тянь-Шаня)",
    latin: "Tulipa greigii",
    category: "Растения",
    status: "Красная книга КР • Редкий вид",
    statusColor: "bg-rose-500/20 text-rose-200 border-rose-400/40",
    region: "Предгорья Западного Тянь-Шаня, Талас, Чаткал",
    photo: PHOTOS.greigTulip,
    gradient: "from-rose-800 via-orange-900 to-slate-950",
    shortDesc:
      "«Король тюльпанов» с огненно-алыми лепестками и пёстрыми листьями.",
    fullDesc:
      "Тюльпан Грейга — один из самых красивых дикорастущих тюльпанов мира, родом из гор Центральной Азии. Именно он стал родоначальником более 300 мировых культурных сортов тюльпанов.",
    facts: [
      "От прорастания семечка до первого цветения в дикой природе проходит от 5 до 7 лет.",
      "Срывать дикие тюльпаны на букеты запрещено — растение без листьев погибает.",
      "На листьях тюльпана Грейга есть характерные тёмно-бордовые штрихи.",
    ],
  },
  {
    id: 5,
    name: "Заповедник Сары-Челек",
    latin: "Биосферный резерват ЮНЕСКО",
    category: "Заповедники",
    status: "Всемирная сеть резерватов (с 1978 г.)",
    statusColor: "bg-sky-500/20 text-sky-200 border-sky-400/40",
    region: "Чаткальский хребет, Джалал-Абадская область",
    photo: PHOTOS.saryChelek,
    gradient: "from-cyan-800 via-blue-900 to-emerald-950",
    shortDesc:
      "Каскад из семи кристально чистых горных озёр в окружении реликтовых лесов.",
    fullDesc:
      "Сары-Челек образовался около 10 000 лет назад в результате мощного горного обвала, перегородившего ущелье. На сравнительно небольшой территории здесь сосредоточено более 1 000 видов растений, 160 видов птиц и 40 видов млекопитающих.",
    facts: [
      "Название переводится с кыргызского как «Жёлтая чаша» — осенью листва вокруг озера становится золотой.",
      "Глубина главного озера достигает 234 метров (третье по глубине в Центральной Азии).",
      "Здесь строго ограничен массовый туризм для защиты хрупкой экосистемы.",
    ],
  },
  {
    id: 6,
    name: "Природный парк Ала-Арча",
    latin: "Государственный природный парк",
    category: "Заповедники",
    status: "Особо охраняемая природная территория",
    statusColor: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    region: "Кыргызский Ала-Тоо, 40 км от Бишкека",
    photo: PHOTOS.alaArcha,
    gradient: "from-teal-800 via-emerald-900 to-slate-950",
    shortDesc:
      "Главные зелёные лёгкие и альпинистская жемчужина рядом со столицей.",
    fullDesc:
      "Ущелье Ала-Арча («Пёстрая арча») названо в честь многовековых зарослей можжевельника-арчи, выделяющих целебные фитонциды. Парк защищает истоки реки Ала-Арча, питающей столицу, и хранит десятки ледников.",
    facts: [
      "Арча растёт крайне медленно, но живёт до 600–800 лет, очищая горный воздух.",
      "В парке проложены экологические тропы к водопаду Ак-Сай и леднику Адыгене.",
      "Въезд в парк переведён на экологический контроль для снижения нагрузки на природу.",
    ],
  },
  {
    id: 7,
    name: "Природный парк Каракол",
    latin: "Государственный природный парк",
    category: "Заповедники",
    status: "Охраняемая зона Терскей Ала-Тоо",
    statusColor: "bg-indigo-500/20 text-indigo-200 border-indigo-400/40",
    region: "Иссык-Кульская область, ущелье Каракол",
    photo: PHOTOS.karakol,
    gradient: "from-blue-900 via-indigo-950 to-slate-950",
    shortDesc:
      "Величественные еловые леса, бирюзовое озеро Ала-Куль и ледники Терскея.",
    fullDesc:
      "Созданный для сохранения уникальных ландшафтов Прииссыккулья, парк Каракол объединяет густые леса тянь-шаньской ели, альпийские луга и высокогорное озеро Ала-Куль на высоте 3 532 метра.",
    facts: [
      "Цвет воды озера Ала-Куль меняется от бирюзового до ярко-фиолетового в зависимости от освещения.",
      "Леса парка служат убежищем для косули, рыси, кабана и беркута.",
      "Парк является эталоном развития ответственного горного треккинга.",
    ],
  },
  {
    id: 8,
    name: "Высокогорное озеро Сон-Куль",
    latin: "Заповедная зона Каратал-Жапырык",
    category: "Заповедники",
    status: "Рамсарское водно-болотное угодье",
    statusColor: "bg-cyan-500/20 text-cyan-200 border-cyan-400/40",
    region: "Нарынская область • 3 016 м над ур. моря",
    photo: PHOTOS.sonKul,
    gradient: "from-sky-900 via-slate-900 to-emerald-950",
    shortDesc:
      "Небесное озеро в окружении кочевых пастбищ джайлоо и редких водоплавающих птиц.",
    fullDesc:
      "Сон-Куль — второе по величине озеро Кыргызстана, расположенное в высокой горной котловине. Летом здесь разбивают юрточные городки, а заповедные берега служат домом для редких журавлей-красавок и горных гусей.",
    facts: [
      "С октября по май озеро сковано льдом толщиной более одного метра.",
      "На Сон-Куле активно развивается ответственный экотуризм без капитальной застройки берегов.",
      "Окружающие луга богаты эдельвейсами и целебными альпийскими травами.",
    ],
  },
];

const BEFORE_AFTER_SCENARIOS = [
  {
    id: "glaciers",
    title: "Ледники Тянь-Шаня: 1995 vs 2026",
    subtitle: "Как изменение климата и пыль сокращают вечные снега Кыргызстана",
    beforeLabel: "1995 год • Мощный ледниковый панцирь",
    afterLabel: "2026 год • Отступление льда на 16%",
    beforePhoto: PHOTOS.glacierPast,
    afterPhoto: PHOTOS.glacierNow,
    statBefore: "100% базовой площади оледенения (конец XX века)",
    statAfter:
      "-16% площади потеряно; к 2100 г. под угрозой до 50% малых ледников",
    summary:
      "Ледники Кыргызстана питают реки Нарын, Чу и Сырдарью. Внедрение капельного орошения, защита горных лесов и переход на чистую энергетику помогают сохранить водный баланс региона.",
  },
  {
    id: "bishkek-air",
    title: "Воздух Бишкека: Ясный день vs Зимний смог",
    subtitle:
      "Влияние угольного отопления и температурной инверсии на атмосферу столицы",
    beforeLabel: "Ясный горный воздух • AQI 28 (Норма)",
    afterLabel: "Пик зимнего смога • AQI 285 (Опасно)",
    beforePhoto: PHOTOS.bishkekClear,
    afterPhoto: PHOTOS.bishkekSmog,
    statBefore:
      "PM2.5: 12 мкг/м³ — чистый горный ветер с хребта Кыргызский Ала-Тоо",
    statAfter: "PM2.5: 190+ мкг/м³ — превышение нормы ВОЗ более чем в 12 раз",
    summary:
      "Газификация жилмассивов, утепление частных домов, развитие электробусов и зелёных парковых поясов способны вернуть Бишкеку статус одного из самых зелёных городов Центральной Азии.",
  },
];

const CHALLENGES = [
  {
    id: "smog",
    title: "Смог и загрязнение воздуха в Бишкеке и городах",
    cities: "Бишкек, Ош, Токмок, Кара-Балта",
    metric: "до 250–400 AQI",
    metricLabel: "в пиковые зимние дни (норма ВОЗ — до 50)",
    severity: 92,
    barColor: "bg-rose-500",
    causes: [
      "Отопление частного сектора и жилмассивов некачественным углём (до 60% вклада зимой)",
      "Выхлопные газы устаревшего автотранспорта и пробки в центре городов",
      "Температурная инверсия и плотная застройка, перекрывающая продуваемость горным ветром",
    ],
    solutions: [
      "Газификация жилмассивов и переход на тепловые насосы / электроотопление",
      "Развитие электробусов, велодорожек и выделенных полос общественного транспорта",
      "Утепление домов (энергоэффективность снижает расход топлива на 35–40%)",
    ],
  },
  {
    id: "glaciers",
    title: "Ускоренное таяние ледников Тянь-Шаня",
    cities: "Хребты Тянь-Шаня, Ак-Шыйрак и Алай",
    metric: "-16% площади",
    metricLabel: "потеряно за последние 50 лет; прогноз до -50% к 2100 году",
    severity: 85,
    barColor: "bg-sky-500",
    causes: [
      "Глобальное потепление (в горах Центральной Азии температура растёт быстрее среднего по миру)",
      "Оседание чёрной сажи и пыли на поверхности льда, ускоряющее поглощение солнечного тепла",
      "Сокращение площади высокогорных лесов, удерживающих влагу",
    ],
    solutions: [
      "Внедрение капельного орошения в сельском хозяйстве (экономия воды до 50%)",
      "Строительство малых и средних ГЭС с минимальным воздействием на экосистемы",
      "Мониторинг прорывоопасных высокогорных озёр и защита ледовых массивов",
    ],
  },
  {
    id: "waste",
    title: "Твёрдые бытовые отходы и пластик",
    cities: "Полигоны городов и побережье Иссык-Куля",
    metric: "1,1+ млн тонн",
    metricLabel: "мусора образуется ежегодно; перерабатывается менее 10%",
    severity: 78,
    barColor: "bg-amber-500",
    causes: [
      "Отсутствие массовой системы раздельного сбора во дворах по всей стране",
      "Огромное количество одноразовых пакетов, ПЭТ-бутылок и упаковки",
      "Стихийные свалки вдоль русел рек и в зонах отдыха в туристический сезон",
    ],
    solutions: [
      "Развитие сети фандоматов и пунктов приёма вторсырья в шаговой доступности",
      "Отказ от одноразовых пакетов (закон об ограничении пластика на Иссык-Куле)",
      "Запуск современных мусоросортировочных заводов и биогазовых установок",
    ],
  },
  {
    id: "pastures",
    title: "Деградация пастбищ и сокращение лесов",
    cities: "Присельские пастбища и горные склоны",
    metric: "до 40% пастбищ",
    metricLabel: "подвержены чрезмерному выпасу и эрозии почв",
    severity: 70,
    barColor: "bg-emerald-600",
    causes: [
      "Круглогодичный выпас скота вблизи сёл вместо отгона на дальние джайлоо",
      "Незаконная вырубка деревьев и кустарников на дрова",
      "Снижение биоразнообразия кормовых трав и рост оползневой опасности",
    ],
    solutions: [
      "Строгое соблюдение планов ротации пастбищ пастбищными комитетами",
      "Национальная кампания «Жашыл Мурас» (Зелёное наследие) по высадке миллионов саженцев",
      "Капельный полив молодых посадок в засушливых зонах",
    ],
  },
];

const RECYCLING_POINTS = [
  {
    id: 1,
    type: "Пластик",
    accepted:
      "ПЭТ-бутылки (маркировка 1), флаконы от бытовой химии (2 HDPE), чистая стрейч-плёнка",
    howToPrepare:
      "Сполоснуть от остатков напитков, снять термоусадочную плёнку и максимально сжать бутылку.",
    where:
      "Эко-боксы в ТРЦ Бишкека (Asia Mall, Bishkek Park, Дордой Плаза), пункты Tazar и эко-дворы.",
    badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
  },
  {
    id: 2,
    type: "Стекло",
    accepted:
      "Стеклянные бутылки и банки любого цвета (прозрачные, зелёные, коричневые)",
    howToPrepare:
      "Вымыть изнутри, снять металлические и пластиковые крышки. Битое стекло сдавать отдельно.",
    where:
      "Пункты приёма стеклотары на рынках (Ошский, Аламединский, Орто-Сайский) и эко-станции.",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  {
    id: 3,
    type: "Макулатура",
    accepted:
      "Картонные коробки, офисная бумага, тетради, газеты, книги без твёрдых пластиковых обложек",
    howToPrepare:
      "Сложить коробки плоско, убрать скотч, металлические пружины и скрепки. Бумага должна быть сухой.",
    where:
      "Пункты приёма вторсырья в жилых районах Бишкека, Оша, Каракола; эко-акции по выходным.",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
  },
  {
    id: 4,
    type: "Батарейки",
    accepted:
      "Пальчиковые батарейки (АА, ААА), аккумуляторы, таблетки, старые мобильные телефоны и кабели",
    howToPrepare:
      "Заклеить контакты литиевых батареек скотчем, хранить в сухой пластиковой ёмкости до сдачи.",
    where:
      "Специальные оранжевые боксы в супермаркетах («Глобус», «Азия»), офисах сотовых операторов и вузах.",
    badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
  },
];

const INITIATIVES = [
  {
    title: "Таза Иссык-Куль: очистка берегов и дна озера",
    location: "Иссык-Кульская область",
    tag: "Волонтёрство и дайвинг",
    description:
      "Масштабные акции молодёжи, местных жителей и дайверов-волонтёров по уборке пляжей и подъёму брошенных рыболовных сетей и пластика со дна Иссык-Куля.",
    result:
      "Подняты километры старых сетей, очищены десятки километров береговой линии.",
  },
  {
    title: "ЭкоДеми и зелёные школы Кыргызстана",
    location: "Бишкек, Ош, Нарын, Каракол",
    tag: "Экообразование",
    description:
      "Общественные фонды, школьники и студенты создают питомники саженцев, внедряют раздельный сбор макулатуры и пластика в классах, проводят эко-хакатоны.",
    result:
      "Более 150 школ и вузов страны внедрили систему сортировки и озеленения.",
  },
  {
    title: "Цифровая сортировка и велоинфраструктура",
    location: "Бишкек и регионы",
    tag: "Зелёный город",
    description:
      "Кыргызстанские эко-проекты (Tazar, эко-дворы, велосообщества) развивают карту пунктов приёма вторсырья, вывоз отсортированного мусора и культуру велотранспорта.",
    result:
      "Десятки тонн пластика, картона и стекла отправляются на заводы вместо свалки.",
  },
  {
    title: "Национальная кампания «Жашыл Мурас»",
    location: "Все 7 областей Кыргызстана",
    tag: "Озеленение и климат",
    description:
      "Общенациональная программа по высадке миллионов саженцев лиственных и хвойных деревьев вдоль дорог, вокруг городов и на горных склонах с участием граждан.",
    result:
      "Формирование зелёных поясов вокруг городов и укрепление горных склонов.",
  },
];

const QUIZ_QUESTIONS = [
  {
    question: "Какую долю территории Кыргызстана занимают горы?",
    options: ["Около 55%", "Около 74%", "Более 90% (около 94%)", "Ровно 80%"],
    correct: 2,
    explanation:
      "Около 94% территории Кыргызстана расположено выше 1 000 метров над уровнем моря, а средняя высота страны составляет 2 750 метров!",
  },
  {
    question:
      "Почему озеро Иссык-Куль не замерзает даже в сильные зимние морозы?",
    options: [
      "Из-за подводных вулканов на дне",
      "Из-за большой глубины, огромного запаса тепла и лёгкой солоноватости воды",
      "Потому что зимой там всегда выше +10°C",
      "Из-за горячих источников по всему периметру",
    ],
    correct: 1,
    explanation:
      "Огромная масса воды (глубина до 668 м) за лето накапливает колоссальное количество тепла, а минерализация (~5,9‰) понижает точку замерзания.",
  },
  {
    question:
      "Какое животное считается главным индикатором здоровья высокогорных экосистем Тянь-Шаня?",
    options: [
      "Снежный барс (Илбирс)",
      "Бурый медведь",
      "Степной волк",
      "Сурок Мензбира",
    ],
    correct: 0,
    explanation:
      "Снежный барс находится на вершине пищевой пирамиды. Стабильная популяция барса означает, что в горах достаточно диких копытных и здоровые пастбища.",
  },
  {
    question: "Чем уникальны леса Арсланбоба в Джалал-Абадской области?",
    options: [
      "Это самый северный бамбуковый лес",
      "Это крупнейший в мире реликтовый орехово-плодовый лес",
      "Там растут только секвойи",
      "Они были посажены вручную в XX веке",
    ],
    correct: 1,
    explanation:
      "Ореховые леса Арсланбоба — крупнейший естественный массив грецкого ореха на планете, сохранившийся с доледникового периода.",
  },
  {
    question:
      "Что является главным источником зимнего смога (частиц PM2.5) в Бишкеке?",
    options: [
      "Крупные металлургические заводы",
      "Отопление частного сектора углём и выхлопы транспорта при температурной инверсии",
      "Пыльные бури с пустыни Каракумы",
      "Работа гидроэлектростанций",
    ],
    correct: 1,
    explanation:
      "В безветренную морозную погоду над Бишкеком образуется слой холодного воздуха (инверсия), который запирает дым от печей частного сектора и выхлопы авто.",
  },
  {
    question:
      "Сколько лет требуется тянь-шаньской ели, чтобы вырасти в полноценное взрослое дерево?",
    options: ["10–15 лет", "25–30 лет", "80–120 лет", "5 лет"],
    correct: 2,
    explanation:
      "В суровых горных условиях ель Шренка растёт очень медленно — в первые 10 лет она достигает высоты всего около полуметра.",
  },
  {
    question:
      "Какой процент водных ресурсов Центральной Азии формируется в горах Кыргызстана?",
    options: [
      "Около 12%",
      "Около 25%",
      "Почти половина (около 48%)",
      "Более 85%",
    ],
    correct: 2,
    explanation:
      "Ледники и горные реки Кыргызстана формируют почти половину всего речного стока Центральной Азии, обеспечивая водой соседние страны.",
  },
  {
    question:
      "Как правильно подготовить пластиковую ПЭТ-бутылку перед сдачей на переработку?",
    options: [
      "Налить в неё воду и плотно закрыть",
      "Ополоснуть, снять термоплёнку и сплющить (выпустить воздух)",
      "Сжечь этикетку зажигалкой",
      "Разрезать на мелкие кусочки ножницами",
    ],
    correct: 1,
    explanation:
      "Сплющенная бутылка занимает в 4–5 раз меньше места при транспортировке, а чистый пластик без термоплёнки сразу идёт в переработку.",
  },
];

const HABITS_LIST = [
  {
    id: "bag",
    title: "Хожу в магазин с шоппером или эко-сумкой",
    desc: "Отказ от покупки одноразовых пакетов на кассе в течение недели.",
    points: 15,
    plasticSavedKg: 0.15,
    waterSavedL: 35,
    co2SavedKg: 0.4,
  },
  {
    id: "bottle",
    title: "Ношу многоразовую бутылку для воды / термокружку",
    desc: "Вместо покупки напитков в одноразовом пластике каждый день.",
    points: 20,
    plasticSavedKg: 0.25,
    waterSavedL: 70,
    co2SavedKg: 0.7,
  },
  {
    id: "sort",
    title: "Сортирую пластик, бумагу и стекло дома",
    desc: "Откладываю вторсырьё отдельно и сдаю в эко-боксы.",
    points: 25,
    plasticSavedKg: 0.45,
    waterSavedL: 110,
    co2SavedKg: 1.2,
  },
  {
    id: "batteries",
    title: "Сдаю батарейки в специальные боксы приёма",
    desc: "Одна батарейка загрязняет до 20 м² почвы и 400 л грунтовых вод.",
    points: 20,
    plasticSavedKg: 0.05,
    waterSavedL: 400,
    co2SavedKg: 0.3,
  },
  {
    id: "transport",
    title: "Выбираю пешие прогулки, велосипед или автобус",
    desc: "Минимум 3 дня в неделю обхожусь без личного авто или такси на короткие поездки.",
    points: 20,
    plasticSavedKg: 0.0,
    waterSavedL: 40,
    co2SavedKg: 3.5,
  },
  {
    id: "energy",
    title: "Экономлю воду и электроэнергию дома",
    desc: "Выключаю свет в пустых комнатах и закрываю кран при чистке зубов.",
    points: 15,
    plasticSavedKg: 0.0,
    waterSavedL: 240,
    co2SavedKg: 1.1,
  },
  {
    id: "cleanup",
    title: "Забираю весь мусор с отдыха в горах или на Иссык-Куле",
    desc: "Принцип «Оставь после себя ущелье чище, чем оно было до тебя».",
    points: 25,
    plasticSavedKg: 0.35,
    waterSavedL: 90,
    co2SavedKg: 0.8,
  },
  {
    id: "tree",
    title: "Ухаживаю за саженцем / поливаю деревья во дворе",
    desc: "Личный вклад в озеленение города или села.",
    points: 30,
    plasticSavedKg: 0.1,
    waterSavedL: 120,
    co2SavedKg: 1.5,
  },
];

// ============================================================================
// ПАНОРАМНЫЙ ФОТО-БАННЕР ДЛЯ ВНУТРЕННИХ СТРАНИЦ
// ============================================================================

const PanoramicPageHeader = ({
  photo,
  gradient = "from-slate-950/90 via-emerald-950/80 to-slate-950/85",
  badge,
  title,
  subtitle,
  metrics = [],
  actionButton = null,
}) => (
  <section className="relative overflow-hidden rounded-3xl min-h-[340px] sm:min-h-[380px] flex flex-col justify-end text-white shadow-2xl border border-white/10">
    <SmartImage
      src={photo}
      alt={title}
      fallbackGradient="from-emerald-950 via-teal-900 to-slate-950"
      className="absolute inset-0 w-full h-full object-cover object-center scale-105"
    />
    <div className={`absolute inset-0 bg-gradient-to-r ${gradient}`} />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-transparent" />

    <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-bold text-amber-300">
          <Icons.Sparkles className="w-4 h-4" />
          <span>{badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
          {title}
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
        {metrics.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15"
              >
                <div className="text-[11px] uppercase tracking-wider text-emerald-200/80 font-bold">
                  {m.label}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-white">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        )}
        {actionButton}
      </div>
    </div>
  </section>
);

// ============================================================================
// ПОСЛЕДОВАТЕЛЬНАЯ НАВИГАЦИЯ ВНИЗУ КАЖДОЙ СТРАНИЦЫ («← Назад / Далее →»)
// ============================================================================

const PageSequentialNav = ({ currentPageId, onNavigate }) => {
  const currentIndex = PAGES_CONFIG.findIndex((p) => p.id === currentPageId);
  const prevPage = currentIndex > 0 ? PAGES_CONFIG[currentIndex - 1] : null;
  const nextPage =
    currentIndex < PAGES_CONFIG.length - 1
      ? PAGES_CONFIG[currentIndex + 1]
      : null;

  return (
    <section className="mt-16 pt-8 border-t border-slate-200/90">
      <div className="flex flex-col sm:flex-row items-stretch justify-between gap-4">
        {prevPage ? (
          <button
            onClick={() => onNavigate(prevPage.id)}
            className="group flex items-center gap-4 p-5 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-emerald-500/60 text-left transition-all duration-200 cursor-pointer min-h-[78px] sm:max-w-sm shadow-xs hover:shadow-md active:scale-[0.99]"
          >
            <div className="w-11 h-11 rounded-xl bg-slate-100 group-hover:bg-emerald-100 text-slate-700 group-hover:text-emerald-800 flex items-center justify-center shrink-0 transition-colors">
              <Icons.ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                ← Шаг {prevPage.step} • Предыдущий раздел
              </div>
              <div className="text-base font-extrabold text-slate-800 group-hover:text-emerald-900 mt-0.5">
                {prevPage.label}
              </div>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextPage ? (
          <button
            onClick={() => onNavigate(nextPage.id)}
            className="group flex-1 sm:max-w-xl flex items-center justify-between gap-4 p-5 sm:px-7 rounded-2xl bg-gradient-to-r from-[#1B4332] via-[#1E563E] to-[#005F73] hover:from-[#143728] hover:to-[#004c5c] text-white text-left shadow-lg shadow-emerald-950/15 hover:shadow-xl transition-all duration-200 cursor-pointer min-h-[84px] active:scale-[0.99]"
          >
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <span>Следующий раздел • Шаг {nextPage.step} из 05</span>
              </div>
              <div className="text-lg sm:text-xl font-extrabold text-white">
                {nextPage.label} →
              </div>
              <p className="text-xs sm:text-sm text-emerald-100/85 line-clamp-1">
                {nextPage.teaser}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-400 group-hover:bg-amber-300 text-slate-950 flex items-center justify-center shrink-0 shadow-md transition-transform group-hover:translate-x-1">
              <Icons.ArrowRight className="w-6 h-6" />
            </div>
          </button>
        ) : (
          <button
            onClick={() => onNavigate("home")}
            className="group flex-1 sm:max-w-xl flex items-center justify-between gap-4 p-5 sm:px-7 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-800 hover:to-teal-800 text-white text-left shadow-lg transition-all duration-200 cursor-pointer min-h-[84px] active:scale-[0.99]"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Маршрут пройден • 05 из 05
              </div>
              <div className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                Вернуться на Главную
              </div>
              <p className="text-xs sm:text-sm text-emerald-100/85">
                Вы изучили все разделы портала «Таза Келечек»
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white text-emerald-900 flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
              <Icons.Compass className="w-6 h-6" />
            </div>
          </button>
        )}
      </div>
    </section>
  );
};

// ============================================================================
// ИНТЕРАКТИВНЫЙ СЛАЙДЕР «БЫЛО / СТАЛО» ПОВЕРХ ФОТОГРАФИЙ
// ============================================================================

const BeforeAfterComparison = () => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const scenario = BEFORE_AFTER_SCENARIOS[scenarioIdx];

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos(Math.round((x / rect.width) * 100));
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) updatePosition(e.clientX);
    };
    const handleTouchMove = (e) => {
      if (isDragging && e.touches[0]) updatePosition(e.touches[0].clientX);
    };
    const stopDrag = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("mouseup", stopDrag);
      window.addEventListener("touchend", stopDrag);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchend", stopDrag);
    };
  }, [isDragging]);

  return (
    <section className="rounded-3xl bg-slate-950 text-white p-6 sm:p-10 shadow-2xl border border-white/10 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider mb-3">
            <Icons.Sliders className="w-3.5 h-3.5" />
            <span>Интерактивное сравнение • Двигайте ползунок</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            {scenario.title}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-1">
            {scenario.subtitle}
          </p>
        </div>

        {/* Переключатель сценариев */}
        <div className="flex flex-wrap gap-2">
          {BEFORE_AFTER_SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              onClick={() => {
                setScenarioIdx(idx);
                setSliderPos(52);
              }}
              className={`px-4 py-3 min-h-[46px] rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                scenarioIdx === idx
                  ? "bg-amber-400 text-slate-950 shadow-lg"
                  : "bg-white/10 text-slate-200 hover:bg-white/20 border border-white/15"
              }`}
            >
              {sc.id === "glaciers" ? "Ледники Тянь-Шаня" : "Воздух Бишкека"}
            </button>
          ))}
        </div>
      </div>

      {/* Контейнер сравнения изображений */}
      <div
        ref={containerRef}
        onMouseDown={(e) => {
          setIsDragging(true);
          updatePosition(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          if (e.touches[0]) updatePosition(e.touches[0].clientX);
        }}
        className="relative h-[320px] sm:h-[440px] lg:h-[500px] rounded-2xl overflow-hidden select-none cursor-ew-resize border border-white/20 shadow-inner"
      >
        {/* Слой ПОСЛЕ (правый фон) */}
        <div className="absolute inset-0">
          <SmartImage
            src={scenario.afterPhoto}
            alt={scenario.afterLabel}
            fallbackGradient="from-rose-950 via-slate-900 to-amber-950"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/30" />
          <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-xl bg-rose-600/90 backdrop-blur-md text-white text-xs sm:text-sm font-extrabold shadow-lg">
            {scenario.afterLabel}
          </span>
        </div>

        {/* Слой БЫЛО (левый обрезаемый слой через clipPath) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <SmartImage
            src={scenario.beforePhoto}
            alt={scenario.beforeLabel}
            fallbackGradient="from-sky-900 via-emerald-900 to-slate-950"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/25" />
          <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-xl bg-emerald-600/90 backdrop-blur-md text-white text-xs sm:text-sm font-extrabold shadow-lg">
            {scenario.beforeLabel}
          </span>
        </div>

        {/* Вертикальная разделительная линия и круглая ручка */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.9)] pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-2xl border-4 border-slate-950 font-extrabold">
            <Icons.Sliders className="w-5 h-5" />
          </div>
        </div>

        {/* Подсказка-ползунок для клавиатуры / тапа */}
        <input
          type="range"
          min="5"
          max="95"
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          aria-label="Сравнение было и стало"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 w-64 sm:w-80 accent-amber-400 z-20 cursor-pointer"
        />
      </div>

      {/* Сравнительные факты под слайдером */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/30">
          <div className="text-xs font-bold uppercase text-emerald-300 mb-1">
            Было (Эталон)
          </div>
          <p className="text-sm text-white font-medium">
            {scenario.statBefore}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-400/30">
          <div className="text-xs font-bold uppercase text-rose-300 mb-1">
            Стало (Текущий вызов)
          </div>
          <p className="text-sm text-white font-medium">{scenario.statAfter}</p>
        </div>
      </div>
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
        {scenario.summary}
      </p>
    </section>
  );
};

// ============================================================================
// ИНТЕРАКТИВНАЯ КАРТА ЗАПОВЕДНИКОВ И ЭКО-ТОЧЕК КЫРГЫЗСТАНА
// ============================================================================

const KyrgyzstanEcoMap = () => {
  const [activeSpot, setActiveSpot] = useState(MAP_SPOTS[0]);

  return (
    <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-[#0F2F28] to-[#082F49] text-white p-6 sm:p-10 shadow-2xl border border-white/10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold uppercase tracking-wider mb-3">
            <Icons.MapPin className="w-3.5 h-3.5" />
            <span>Интерактивная география КР</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Карта заповедников и природных жемчужин Кыргызстана
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-1">
            Нажмите на любой маячок на карте Кыргызстана, чтобы открыть карточку
            объекта.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Левая колонка: стилизованная интерактивная SVG-карта КР с пульсирующими маркерами */}
        <div className="lg:col-span-7 rounded-3xl bg-white/5 backdrop-blur-md border border-white/15 p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="flex flex-wrap gap-2 mb-3 z-10">
            {MAP_SPOTS.map((spot) => (
              <button
                key={spot.id}
                onClick={() => setActiveSpot(spot)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeSpot.id === spot.id
                    ? "bg-amber-400 text-slate-950 shadow-md"
                    : "bg-white/10 text-slate-200 hover:bg-white/20"
                }`}
              >
                {spot.name
                  .replace("Природный парк ", "")
                  .replace("Биосферный заповедник ", "")
                  .replace("Биосферная территория ", "")
                  .replace("Заповедная зона озера ", "")
                  .replace("Ореховый массив ", "")}
              </button>
            ))}
          </div>

          <div className="relative w-full aspect-[16/9] min-h-[260px]">
            <svg
              viewBox="0 0 100 65"
              className="w-full h-full overflow-visible"
            >
              <defs>
                <linearGradient
                  id="kgContour"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
                  <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.25" />
                </linearGradient>
              </defs>

              {/* Стилизованный контур территории Кыргызской Республики */}
              <path
                d="M 6,54 L 14,48 L 22,42 L 26,33 L 34,24 L 46,19 L 60,18 L 78,21 L 94,26 L 96,35 L 84,42 L 73,47 L 60,51 L 46,56 L 32,60 L 18,61 L 8,58 Z"
                fill="url(#kgContour)"
                stroke="#34d399"
                strokeWidth="0.6"
                strokeLinejoin="round"
              />

              {/* Силуэт озера Иссык-Куль */}
              <ellipse
                cx="74"
                cy="29"
                rx="7.5"
                ry="2.5"
                fill="#38bdf8"
                fillOpacity="0.55"
                stroke="#bae6fd"
                strokeWidth="0.3"
              />

              {/* Силуэт озера Сон-Куль */}
              <ellipse
                cx="52"
                cy="43"
                rx="2.6"
                ry="1.4"
                fill="#38bdf8"
                fillOpacity="0.55"
              />

              {/* Горные хребты (декоративные штрихи) */}
              <path
                d="M 30,30 L 42,26 L 58,28 M 36,44 L 54,48 L 74,40"
                stroke="#ffffff"
                strokeOpacity="0.18"
                strokeWidth="0.4"
                strokeDasharray="1.5 1.5"
                fill="none"
              />
            </svg>

            {/* Интерактивные кнопки-маркеры поверх карты */}
            {MAP_SPOTS.map((spot) => {
              const isSelected = activeSpot.id === spot.id;
              return (
                <button
                  key={spot.id}
                  onClick={() => setActiveSpot(spot)}
                  style={{
                    left: `${spot.coords.x}%`,
                    top: `${spot.coords.y}%`,
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center cursor-pointer focus:outline-none"
                  aria-label={spot.name}
                >
                  <span
                    className={`relative flex items-center justify-center rounded-full transition-all ${
                      isSelected
                        ? "w-8 h-8 bg-amber-400 text-slate-950 scale-110 shadow-[0_0_20px_rgba(251,191,36,0.9)] ring-4 ring-amber-400/35"
                        : "w-6 h-6 bg-emerald-400 text-slate-950 hover:scale-110 shadow-md"
                    }`}
                  >
                    <Icons.MapPin className="w-3.5 h-3.5" />
                  </span>
                  <span
                    className={`mt-1 px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-extrabold whitespace-nowrap transition-all ${
                      isSelected
                        ? "bg-amber-400 text-slate-950 shadow-md"
                        : "bg-slate-950/80 text-white border border-white/15 group-hover:bg-slate-900"
                    }`}
                  >
                    {spot.name.split(" ").slice(-1)[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Правая колонка: карточка выбранной природной точки с фото */}
        <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-white/10 backdrop-blur-xl border border-white/15 flex flex-col justify-between shadow-xl">
          <div className="relative h-56 overflow-hidden">
            <SmartImage
              src={activeSpot.photo}
              alt={activeSpot.name}
              fallbackGradient="from-emerald-900 via-teal-900 to-slate-950"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold">
                {activeSpot.badge}
              </span>
            </div>
            <div className="absolute bottom-4 left-5 right-5">
              <div className="text-xs text-emerald-300 font-bold flex items-center gap-1">
                <Icons.MapPin className="w-3.5 h-3.5" />
                <span>{activeSpot.region}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                {activeSpot.name}
              </h3>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
            <p className="text-sm text-slate-200 leading-relaxed">
              {activeSpot.description}
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                <div className="text-[11px] text-emerald-200/80">Высота</div>
                <div className="text-sm font-extrabold text-white mt-0.5">
                  {activeSpot.altitude}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                <div className="text-[11px] text-emerald-200/80">Площадь</div>
                <div className="text-sm font-extrabold text-white mt-0.5">
                  {activeSpot.area}
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-xs text-emerald-100">
              <strong className="text-amber-300">Ключевые виды: </strong>
              {activeSpot.species}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// СТРАНИЦА 1: ГЛАВНАЯ (ПОЛНОЭКРАННЫЙ HERO + 4 ЗОНЫ + ГАЛЕРЕЯ + ЭКОНОМИКА)
// ============================================================================

const HomePage = ({ onNavigate }) => {
  const [selectedEco, setSelectedEco] = useState(ECOSYSTEMS[0]);
  const [galleryFilter, setGalleryFilter] = useState("Все");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === "Все") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % filteredGallery.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) =>
            (prev - 1 + filteredGallery.length) % filteredGallery.length,
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, filteredGallery.length]);

  return (
    <div className="space-y-16">
      {/* 1. ПОЛНОЭКРАННЫЙ HERO С ПАНОРАМОЙ ТЯНЬ-ШАНЯ И ЖИВЫМ МОНИТОРИНГОМ */}
      <section className="relative overflow-hidden rounded-3xl min-h-[82vh] lg:min-h-[86vh] flex flex-col justify-between text-white shadow-2xl border border-white/10">
        <SmartImage
          src={PHOTOS.heroMountains}
          alt="Горы Тянь-Шаня, Кыргызстан"
          fallbackGradient="from-[#071E1A] via-[#1B4332] to-[#005F73]"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-emerald-950/78 to-slate-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />

        {/* Верхняя строка статуса */}
        <div className="relative z-10 px-6 pt-8 sm:px-12 sm:pt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-200 text-xs sm:text-sm font-bold">
            <Icons.Sparkles className="w-4 h-4 text-amber-300" />
            <span>Шаг 01 • Национальный экопортал Кыргызстана</span>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/15 text-xs font-bold text-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Эко-мониторинг КР: Тянь-Шань • Иссык-Куль • Бишкек</span>
          </div>
        </div>

        {/* Центральный заголовок + Виджет эко-мониторинга */}
        <div className="relative z-10 px-6 py-10 sm:px-12 lg:px-16 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Чистый Кыргызстан —{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-200 to-amber-300">
                энергия гор, воды и общества
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-200/90 leading-relaxed max-w-2xl">
              От вечных ледников Тянь-Шаня и прозрачного Иссык-Куля до чистого
              воздуха в Бишкеке и Оше. Откройте природное наследие страны и
              станьте частью зелёных перемен.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-2">
              <button
                onClick={() => onNavigate("challenges", "calculator-section")}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 min-h-[56px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-base shadow-xl shadow-amber-500/25 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Icons.Calculator className="w-5 h-5" />
                <span>Рассчитать свой эко-след</span>
              </button>
              <button
                onClick={() => onNavigate("nature")}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 min-h-[56px] rounded-2xl bg-white/12 hover:bg-white/22 backdrop-blur-md border-2 border-white/30 text-white font-extrabold text-base hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Icons.Mountain className="w-5 h-5 text-emerald-300" />
                <span>Карта природы КР</span>
              </button>
            </div>
          </div>

          {/* Стеклянный виджет оперативной эко-сводки Кыргызстана */}
          <div className="lg:col-span-5 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-white">
                <Icons.Activity className="w-5 h-5 text-amber-300" />
                <span>Оперативная сводка экосистем КР</span>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200">
                Живые данные
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-slate-950/45 border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-300">
                    Бишкек • Качество воздуха
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    Требуется переход на газ и электротранспорт
                  </div>
                </div>
                <span className="px-3 py-1 rounded-xl bg-amber-400/20 text-amber-300 text-xs font-extrabold border border-amber-400/30">
                  AQI 142
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/45 border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-300">
                    Ош • Качество воздуха
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    Умеренный уровень, программа озеленения
                  </div>
                </div>
                <span className="px-3 py-1 rounded-xl bg-sky-400/20 text-sky-200 text-xs font-extrabold border border-sky-400/30">
                  AQI 78
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/45 border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-300">
                    Озеро Иссык-Куль • Чистота воды
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    Прозрачность до 20 м • Запрет пластика
                  </div>
                </div>
                <span className="px-3 py-1 rounded-xl bg-emerald-400/20 text-emerald-200 text-xs font-extrabold border border-emerald-400/30">
                  Норма
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Нижняя полоса 4 ключевых цифр страны */}
        <div className="relative z-10 px-6 pb-8 sm:px-12 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                value: "94%",
                label: "территории занимают горы Тянь-Шаня",
                color: "text-emerald-300",
              },
              {
                value: "10 000+",
                label: "ледников — водный щит региона",
                color: "text-cyan-300",
              },
              {
                value: "48%",
                label: "водных ресурсов ЦА рождается в КР",
                color: "text-amber-300",
              },
              {
                value: "600 тыс. га",
                label: "реликтовых ореховых лесов",
                color: "text-sky-300",
              },
            ].map((st, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-950/55 backdrop-blur-md border border-white/15"
              >
                <div
                  className={`text-2xl sm:text-3xl font-extrabold ${st.color}`}
                >
                  {st.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-200/85 mt-1">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. КРУПНЫЕ ФОТО-КАРТОЧКИ 4 ПРИРОДНЫХ ЗОН КЫРГЫЗСТАНА */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
              Природный капитал страны
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
              Четыре уникальные экосистемы Кыргызстана
            </h2>
            <p className="text-slate-600 mt-1.5 max-w-2xl">
              Выберите любую природную зону, чтобы рассмотреть её панораму и
              вклад в будущее страны.
            </p>
          </div>
          <button
            onClick={() => onNavigate("nature")}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl bg-[#1B4332] hover:bg-emerald-900 text-white font-bold text-sm shadow-md transition-all cursor-pointer self-start md:self-auto"
          >
            <span>Карта заповедников КР</span>
            <Icons.ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Сетка 4 крупных фото-карточек для быстрого выбора */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ECOSYSTEMS.map((eco) => {
            const isActive = selectedEco.id === eco.id;
            return (
              <button
                key={eco.id}
                onClick={() => setSelectedEco(eco)}
                className={`group relative h-56 rounded-3xl overflow-hidden text-left transition-all cursor-pointer border-4 ${
                  isActive
                    ? "border-amber-400 shadow-2xl scale-[1.02]"
                    : "border-transparent hover:border-emerald-400/70 shadow-md"
                }`}
              >
                <SmartImage
                  src={eco.photo}
                  alt={eco.title}
                  fallbackGradient={eco.gradient}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                  <span className="self-start px-2.5 py-1 rounded-lg bg-black/45 backdrop-blur-md text-[11px] font-bold text-emerald-200 border border-white/15">
                    {eco.altitude}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-white leading-snug">
                      {eco.title}
                    </h3>
                    <p className="text-xs text-slate-200/85 mt-0.5">
                      {eco.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Широкоформатная карточка выбранной природной зоны с крупным фото */}
        <div className="rounded-3xl overflow-hidden bg-slate-950 text-white shadow-2xl border border-slate-800 grid lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px]">
            <SmartImage
              src={selectedEco.photo}
              alt={selectedEco.title}
              fallbackGradient={selectedEco.gradient}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/85 via-transparent to-transparent" />
            <div className="absolute top-5 left-5">
              <span className="px-3.5 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold shadow-lg">
                {selectedEco.tag}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  {selectedEco.altitude}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {selectedEco.title}
                </h3>
                <p className="text-sm text-slate-300 mt-0.5">
                  {selectedEco.subtitle}
                </p>
              </div>

              <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                {selectedEco.description}
              </p>

              <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/30">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-xs sm:text-sm mb-1">
                  <Icons.TrendingUp className="w-4 h-4" />
                  <span>Вклад в устойчивое развитие Кыргызстана:</span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                  {selectedEco.impact}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10">
              {selectedEco.stats.map((st, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10"
                >
                  <div className="text-xs text-slate-400 font-medium">
                    {st.label}
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                    {st.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ПОЛНОЭКРАННАЯ ФОТОГАЛЕРЕЯ ПРИРОДЫ КЫРГЫЗСТАНА (LIGHTBOX) */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-800 bg-sky-100 px-3 py-1 rounded-full">
              <Icons.Camera className="w-3.5 h-3.5" />
              <span>Фотогалерея Кыргызстана</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
              Величие природы в одном кадре
            </h2>
            <p className="text-slate-600 mt-1">
              Нажмите на любую фотографию, чтобы открыть её в полноэкранном
              режиме.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Все", "Горы и ледники", "Озёра", "Леса и джайлоо"].map((cat) => (
              <button
                key={cat}
                onClick={() => setGalleryFilter(cat)}
                className={`px-4 py-2.5 min-h-[44px] rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  galleryFilter === cat
                    ? "bg-[#1B4332] text-white shadow-md"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-emerald-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all border border-slate-200/80"
            >
              <SmartImage
                src={item.photo}
                alt={item.title}
                fallbackGradient="from-emerald-900 via-slate-900 to-sky-950"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-bold border border-white/15">
                  {item.category}
                </span>
                <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all">
                  <Icons.Maximize className="w-4 h-4" />
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-xs text-emerald-300 font-bold">
                  {item.region}
                </div>
                <h3 className="text-lg font-extrabold mt-0.5">{item.title}</h3>
                <p className="text-xs text-slate-200/85 mt-1 line-clamp-2">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* МОДАЛЬНЫЙ LIGHTBOX НА ВЕСЬ ЭКРАН */}
      {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div className="flex items-center justify-between text-white max-w-6xl w-full mx-auto">
            <span className="text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
              Кадр {lightboxIndex + 1} из {filteredGallery.length} •{" "}
              {filteredGallery[lightboxIndex].category}
            </span>
            <button
              onClick={() => setLightboxIndex(null)}
              className="w-11 h-11 rounded-full bg-white/15 hover:bg-amber-400 hover:text-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Закрыть галерею"
            >
              <Icons.X className="w-6 h-6" />
            </button>
          </div>

          <div
            className="relative max-w-6xl w-full mx-auto my-auto flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() =>
                setLightboxIndex(
                  (prev) =>
                    (prev - 1 + filteredGallery.length) %
                    filteredGallery.length,
                )
              }
              className="absolute left-2 sm:left-4 z-20 w-12 h-12 rounded-full bg-black/55 hover:bg-amber-400 hover:text-slate-950 text-white flex items-center justify-center border border-white/20 cursor-pointer transition-all"
              aria-label="Предыдущее фото"
            >
              <Icons.ChevronLeft className="w-6 h-6" />
            </button>

            <div className="w-full overflow-hidden rounded-3xl border border-white/15 bg-slate-900 shadow-2xl">
              <SmartImage
                src={filteredGallery[lightboxIndex].photo}
                alt={filteredGallery[lightboxIndex].title}
                className="w-full max-h-[68vh] object-cover"
              />
              <div className="p-5 sm:p-6 bg-slate-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-amber-300">
                    {filteredGallery[lightboxIndex].region}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold mt-0.5">
                    {filteredGallery[lightboxIndex].title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    {filteredGallery[lightboxIndex].desc}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() =>
                setLightboxIndex((prev) => (prev + 1) % filteredGallery.length)
              }
              className="absolute right-2 sm:right-4 z-20 w-12 h-12 rounded-full bg-black/55 hover:bg-amber-400 hover:text-slate-950 text-white flex items-center justify-center border border-white/20 cursor-pointer transition-all"
              aria-label="Следующее фото"
            >
              <Icons.ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* 4. ПОЛНОШИРИННАЯ ФОТО-СЕКЦИЯ: ЭКОЛОГИЯ = ЭКОНОМИКА БУДУЩЕГО КР */}
      <section className="relative overflow-hidden rounded-3xl p-6 sm:p-12 text-white shadow-2xl border border-white/10">
        <SmartImage
          src={PHOTOS.futureGreen}
          alt="Зелёное будущее Кыргызстана"
          fallbackGradient="from-emerald-950 via-teal-950 to-slate-950"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-emerald-950/88 to-sky-950/88" />

        <div className="relative z-10 space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300 bg-amber-400/15 border border-amber-400/30 px-3.5 py-1 rounded-full">
              Зелёная стратегия развития
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold mt-3">
              Экология = Экономика будущего Кыргызстана
            </h2>
            <p className="text-slate-200/90 mt-2 text-sm sm:text-base">
              Сохранение природы открывает для страны три стратегические точки
              экономического роста.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/25 text-sky-200 flex items-center justify-center border border-sky-400/30">
                <Icons.Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Устойчивый экотуризм</h3>
              <p className="text-sm text-slate-200/85 leading-relaxed">
                Путешественники со всего мира едут в Кыргызстан ради нетронутых
                гор и кочевой культуры. Чистые тропы и озёра обеспечивают доход
                тысячам семей в регионах.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/25 text-amber-200 flex items-center justify-center border border-amber-400/30">
                <Icons.Sun className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">
                Чистая энергия (ГЭС и Солнце)
              </h3>
              <p className="text-sm text-slate-200/85 leading-relaxed">
                Гидропотенциал горных рек и 300 солнечных дней в году позволяют
                развивать зелёную генерацию, избавляя города от зимнего
                угольного смога.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/25 text-emerald-200 flex items-center justify-center border border-emerald-400/30">
                <Icons.Leaf className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Органический экспорт</h3>
              <p className="text-sm text-slate-200/85 leading-relaxed">
                Высокогорный мёд, грецкий орех Арсланбоба, сухофрукты и чистые
                фермерские продукты создают сильный экспортный бренд
                Кыргызстана.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// СТРАНИЦА 2: ПРИРОДА И БОГАТСТВА (ПАНОРАМА + КАРТА КР + КРАСНАЯ КНИГА)
// ============================================================================

const NaturePage = () => {
  const [filter, setFilter] = useState("Все");
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = [
    { id: "Все", count: NATURE_ITEMS.length },
    {
      id: "Животные",
      count: NATURE_ITEMS.filter((i) => i.category === "Животные").length,
    },
    {
      id: "Растения",
      count: NATURE_ITEMS.filter((i) => i.category === "Растения").length,
    },
    {
      id: "Заповедники",
      count: NATURE_ITEMS.filter((i) => i.category === "Заповедники").length,
    },
  ];

  const filteredItems = useMemo(() => {
    if (filter === "Все") return NATURE_ITEMS;
    return NATURE_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div className="space-y-12">
      {/* Панорамный фото-баннер */}
      <PanoramicPageHeader
        photo={PHOTOS.saryChelek}
        badge="Шаг 02 • Природное наследие и Красная книга КР"
        title="Природные сокровища Кыргызстана"
        subtitle="Интерактивная карта заповедных территорий страны и каталог редких видов животных, растений и национальных парков Тянь-Шаня."
        metrics={[
          { label: "Охраняемых территорий", value: "20+ парков" },
          { label: "Красная книга КР", value: "500+ видов" },
        ]}
      />

      {/* Интерактивная карта заповедников и эко-точек Кыргызстана */}
      <KyrgyzstanEcoMap />

      {/* Каталог Красной книги и заповедников с крупными фото-карточками */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
              Каталог биоразнообразия
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
              Красная книга и заповедники Кыргызстана
            </h2>
            <p className="text-slate-600 mt-1">
              Фильтруйте по категориям или нажмите на любую карточку, чтобы
              изучить научные факты.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#1B4332] text-white shadow-lg"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-emerald-400"
                  }`}
                >
                  <span>{cat.id}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      isActive
                        ? "bg-amber-400 text-slate-950"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group rounded-3xl bg-white border-2 border-slate-200/90 hover:border-emerald-500 overflow-hidden shadow-xs hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <SmartImage
                  src={item.photo}
                  alt={item.name}
                  fallbackGradient={item.gradient}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-xs font-bold border border-white/15">
                    {item.category}
                  </span>
                </div>

                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <p className="text-[11px] italic text-emerald-200/90">
                    {item.latin}
                  </p>
                  <h3 className="text-lg font-extrabold leading-snug">
                    {item.name}
                  </h3>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.shortDesc}
                </p>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-1 text-slate-500 truncate">
                    <Icons.MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span className="truncate">{item.region}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 group-hover:bg-[#1B4332] text-emerald-900 group-hover:text-white font-bold transition-colors shrink-0">
                    <Icons.Eye className="w-3.5 h-3.5" />
                    <span>Факты</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Модальное окно с подробным описанием и фото */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-page-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-72">
              <SmartImage
                src={selectedItem.photo}
                alt={selectedItem.name}
                fallbackGradient={selectedItem.gradient}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-black/50 hover:bg-amber-400 hover:text-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md"
                aria-label="Закрыть"
              >
                <Icons.X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-wider font-extrabold bg-amber-400 text-slate-950 px-3 py-1 rounded-full">
                  {selectedItem.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
                  {selectedItem.name}
                </h2>
                <p className="text-sm italic text-emerald-200">
                  {selectedItem.latin}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5 max-h-[65vh] overflow-y-auto">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900">
                  {selectedItem.status.replace(" • ", ": ")}
                </span>
                <span className="text-xs text-slate-700 font-semibold flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-xl">
                  <Icons.MapPin className="w-3.5 h-3.5 text-emerald-700" />
                  {selectedItem.region}
                </span>
              </div>

              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                {selectedItem.fullDesc}
              </p>

              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5">
                <h4 className="font-bold text-emerald-950 text-sm mb-3 flex items-center gap-2">
                  <Icons.Sparkles className="w-4 h-4 text-emerald-700" />
                  <span>Научные и природные факты:</span>
                </h4>
                <ul className="space-y-2.5">
                  {selectedItem.facts.map((fact, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-emerald-900"
                    >
                      <Icons.CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-6 py-3 min-h-[46px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer"
                >
                  Закрыть карточку
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// СТРАНИЦА 3: ВЫЗОВЫ И ПРОБЛЕМЫ + СЛАЙДЕР «БЫЛО/СТАЛО» + КАЛЬКУЛЯТОР
// ============================================================================

const ChallengesPage = ({ scrollTarget }) => {
  const calcRef = useRef(null);

  useEffect(() => {
    if (scrollTarget === "calculator-section" && calcRef.current) {
      setTimeout(() => {
        calcRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  }, [scrollTarget]);

  const [heatingType, setHeatingType] = useState("central");
  const [carKmPerWeek, setCarKmPerWeek] = useState(80);
  const [plasticItemsPerWeek, setPlasticItemsPerWeek] = useState(10);
  const [waterSaving, setWaterSaving] = useState(true);
  const [sortsWaste, setSortsWaste] = useState(false);

  const footprint = useMemo(() => {
    const heatingEmissions = {
      central: 1.4,
      electric: 0.6,
      gas: 1.8,
      coal: 4.2,
    }[heatingType];

    const transportEmissions = (carKmPerWeek * 52 * 0.19) / 1000;
    const plasticEmissions = (plasticItemsPerWeek * 52 * 0.08) / 1000;
    const baseConsumption = 1.1;
    const sortingDiscount = sortsWaste ? -0.35 : 0;
    const waterDiscount = waterSaving ? -0.15 : 0.2;

    const total = Math.max(
      0.7,
      heatingEmissions +
        transportEmissions +
        plasticEmissions +
        baseConsumption +
        sortingDiscount +
        waterDiscount,
    );

    const treesNeeded = Math.ceil(total * 45);

    let level = {
      label: "Низкий эко-след (Отличный результат!)",
      color: "text-emerald-950 bg-emerald-300",
      advice:
        "Ваш образ жизни бережно относится к природе Кыргызстана. Делитесь привычками с друзьями и участвуйте в посадке деревьев!",
    };

    if (total > 3.2 && total <= 5.5) {
      level = {
        label: "Средний эко-след (Есть потенциал для улучшения)",
        color: "text-amber-950 bg-amber-300",
        advice:
          "Попробуйте сократить поездки на личном авто на короткие дистанции, используйте шоппер и начните сдавать пластик и бумагу в эко-боксы.",
      };
    } else if (total > 5.5) {
      level = {
        label: "Высокий эко-след (Нужны перемены)",
        color: "text-rose-950 bg-rose-300",
        advice:
          "Основной вклад вносят угольное отопление или частые поездки на авто. Утепление дома, переход на газ/тепловой насос и общественный транспорт значительно снизят выбросы.",
      };
    }

    return {
      total: total.toFixed(2),
      treesNeeded,
      level,
    };
  }, [heatingType, carKmPerWeek, plasticItemsPerWeek, waterSaving, sortsWaste]);

  return (
    <div className="space-y-12">
      {/* Панорамный фото-баннер */}
      <PanoramicPageHeader
        photo={PHOTOS.glaciers}
        gradient="from-slate-950/95 via-slate-900/80 to-emerald-950/85"
        badge="Шаг 03 • Анализ экологических вызовов КР"
        title="Главные экологические вызовы Кыргызстана"
        subtitle="Смог в Бишкеке, таяние ледников Тянь-Шаня, пластик и деградация пастбищ — наглядное сравнение «Было / Стало» и расчёт личного углеродного следа."
        actionButton={
          <button
            onClick={() =>
              calcRef.current?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center justify-center gap-2.5 px-6 py-4 min-h-[52px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm shadow-xl cursor-pointer transition-all"
          >
            <Icons.Calculator className="w-5 h-5" />
            <span>К калькулятору ↓</span>
          </button>
        }
      />

      {/* Интерактивный слайдер сравнения БЫЛО / СТАЛО */}
      <BeforeAfterComparison />

      {/* Карточки 4 главных вызовов */}
      <div className="grid md:grid-cols-2 gap-6">
        {CHALLENGES.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                  <Icons.MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {item.cities}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">
                  {item.title}
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <span className="text-lg font-extrabold text-slate-900">
                    {item.metric}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Острота: {item.severity}%
                  </span>
                </div>
                <p className="text-xs text-slate-600 mb-3">
                  {item.metricLabel}
                </p>
                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.barColor}`}
                    style={{ width: `${item.severity}%` }}
                  />
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-2">
                  Основные причины:
                </h4>
                <ul className="space-y-1.5">
                  {item.causes.map((c, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-slate-600 flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
                Пути решения:
              </h4>
              <ul className="space-y-1.5">
                {item.solutions.map((s, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-slate-700 flex items-start gap-2"
                  >
                    <Icons.CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Интерактивный калькулятор углеродного следа */}
      <section
        ref={calcRef}
        id="calculator-section"
        className="scroll-mt-24 rounded-3xl bg-white border-2 border-emerald-600/25 p-6 sm:p-10 shadow-md"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800">
            <Icons.Calculator className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Интерактивный инструмент
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Калькулятор углеродного и экологического следа
            </h2>
          </div>
        </div>
        <p className="text-slate-600 text-sm sm:text-base mb-8">
          Выберите параметры отопления, транспорта, воды и сортировки отходов,
          чтобы узнать свой годовой углеродный след и получить персональные
          рекомендации.
        </p>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-3">
                <Icons.Flame className="w-4 h-4 text-amber-600" />
                <span>Тип отопления вашего жилья зимой:</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: "central", label: "ТЭЦ / Центральное" },
                  { id: "gas", label: "Природный газ" },
                  { id: "electric", label: "Электричество" },
                  { id: "coal", label: "Печь на угле" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setHeatingType(opt.id)}
                    className={`p-3.5 min-h-[48px] rounded-xl text-xs font-bold border-2 text-center transition-all cursor-pointer ${
                      heatingType === opt.id
                        ? "bg-[#1B4332] text-white border-[#1B4332] shadow-md"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold text-slate-800 mb-2">
                <span className="flex items-center gap-2">
                  <Icons.Car className="w-4 h-4 text-sky-600" />
                  <span>Поездки на авто / такси в неделю:</span>
                </span>
                <span className="text-sky-800 bg-sky-100 px-3 py-0.5 rounded-lg font-extrabold">
                  {carKmPerWeek} км/нед
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="400"
                step="10"
                value={carKmPerWeek}
                onChange={(e) => setCarKmPerWeek(Number(e.target.value))}
                className="w-full h-2.5 accent-emerald-700 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>0 км (пешком/автобус)</span>
                <span>150 км</span>
                <span>400+ км</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold text-slate-800 mb-2">
                <span className="flex items-center gap-2">
                  <Icons.ShoppingBag className="w-4 h-4 text-rose-500" />
                  <span>Пластиковых пакетов и бутылок в неделю:</span>
                </span>
                <span className="text-rose-800 bg-rose-100 px-3 py-0.5 rounded-lg font-extrabold">
                  {plasticItemsPerWeek} шт/нед
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                step="1"
                value={plasticItemsPerWeek}
                onChange={(e) => setPlasticItemsPerWeek(Number(e.target.value))}
                className="w-full h-2.5 accent-emerald-700 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>0 (своя сумка и бутылка)</span>
                <span>20 шт</span>
                <span>40 шт</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setWaterSaving((prev) => !prev)}
                className={`flex items-center justify-between p-4 min-h-[64px] rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  waterSaving
                    ? "bg-sky-50 border-sky-500 text-sky-950"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icons.Droplets className="w-5 h-5 text-sky-600 shrink-0" />
                  <div>
                    <div className="text-sm font-bold">Берегу воду</div>
                    <div className="text-xs text-slate-500">
                      Закрываю кран, экономлю
                    </div>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                    waterSaving
                      ? "bg-sky-600 text-white"
                      : "border-2 border-slate-300 bg-white"
                  }`}
                >
                  {waterSaving && <Icons.Check className="w-4 h-4" />}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSortsWaste((prev) => !prev)}
                className={`flex items-center justify-between p-4 min-h-[64px] rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  sortsWaste
                    ? "bg-emerald-50 border-emerald-600 text-emerald-950"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icons.Recycle className="w-5 h-5 text-emerald-700 shrink-0" />
                  <div>
                    <div className="text-sm font-bold">Сортирую отходы</div>
                    <div className="text-xs text-slate-500">
                      Пластик, бумага, стекло
                    </div>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                    sortsWaste
                      ? "bg-emerald-700 text-white"
                      : "border-2 border-slate-300 bg-white"
                  }`}
                >
                  {sortsWaste && <Icons.Check className="w-4 h-4" />}
                </div>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#1B4332] to-[#005F73] text-white p-6 sm:p-8 space-y-5 shadow-xl">
            <div className="text-xs uppercase tracking-wider text-emerald-200 font-bold">
              Ваш годовой эко-след
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-extrabold">
                {footprint.total}
              </span>
              <span className="text-lg text-emerald-200">тонн CO₂ / год</span>
            </div>

            <div
              className={`inline-block px-3.5 py-1.5 rounded-xl text-xs font-extrabold ${footprint.level.color}`}
            >
              {footprint.level.label}
            </div>

            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-400/20 text-emerald-200">
                <Icons.Trees className="w-7 h-7" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-amber-300">
                  {footprint.treesNeeded} деревьев
                </div>
                <div className="text-xs text-emerald-100">
                  нужно посадить для компенсации выбросов за год
                </div>
              </div>
            </div>

            <p className="text-sm text-emerald-50/90 leading-relaxed">
              {footprint.level.advice}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// СТРАНИЦА 4: ОБЩЕСТВО И ИНИЦИАТИВЫ (ПАНОРАМА + ВТОРСЫРЬЁ + ВИКТОРИНА)
// ============================================================================

const SocietyPage = () => {
  const [wasteFilter, setWasteFilter] = useState("Все");
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const wasteCategories = [
    "Все",
    "Пластик",
    "Стекло",
    "Макулатура",
    "Батарейки",
  ];

  const filteredRecycling = useMemo(() => {
    if (wasteFilter === "Все") return RECYCLING_POINTS;
    return RECYCLING_POINTS.filter((p) => p.type === wasteFilter);
  }, [wasteFilter]);

  const handleAnswer = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === QUIZ_QUESTIONS[currentQ].correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQ + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQ((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  };

  const getQuizBadge = () => {
    if (score >= 7) {
      return {
        title: "Хранитель Тянь-Шаня",
        desc: "Блестящий результат! Вы прекрасно разбираетесь в природе и экологии Кыргызстана и можете стать амбассадором зелёных перемен.",
      };
    }
    if (score >= 4) {
      return {
        title: "Осознанный гражданин",
        desc: "Хороший уровень знаний! Вы уже много знаете об экосистемах Кыргызстана, а несколько новых фактов помогут действовать ещё эффективнее.",
      };
    }
    return {
      title: "Начинающий эковолонтёр",
      desc: "Отличное начало! Изучите разделы «Природа» и «Вызовы», чтобы открыть для себя удивительные факты о нашей стране.",
    };
  };

  return (
    <div className="space-y-12">
      {/* Панорамный фото-баннер */}
      <PanoramicPageHeader
        photo={PHOTOS.communityAction}
        gradient="from-slate-950/92 via-sky-950/80 to-emerald-950/85"
        badge="Шаг 04 • Гражданская активность и знания"
        title="Общество, экоинициативы и переработка"
        subtitle="Движения Таза Иссык-Куль, ЭкоДеми и Жашыл Мурас, справочник сдачи вторсырья в Бишкеке и регионах, а также эко-викторина из 8 вопросов."
        metrics={[
          { label: "Зелёных школ", value: "150+ по КР" },
          { label: "Викторина", value: "8 вопросов" },
        ]}
      />

      {/* Экоинициативы Кыргызстана */}
      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Вдохновляющие экоинициативы в Кыргызстане
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {INITIATIVES.map((init, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs hover:border-emerald-400 transition-colors flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                    {init.tag}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Icons.MapPin className="w-3.5 h-3.5 text-sky-600" />
                    {init.location}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {init.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {init.description}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-sky-50/90 border border-sky-100 text-xs sm:text-sm text-sky-950 font-medium">
                <strong className="text-sky-800">Результат: </strong>
                {init.result}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Справочник пунктов и правил сдачи вторсырья */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-2">
            <Icons.Recycle className="w-3.5 h-3.5" />
            <span>Практический гид</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Куда и как сдать вторсырьё в Бишкеке и регионах
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Переключайте вкладки, чтобы посмотреть правила подготовки и адреса
            приёма.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {wasteCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setWasteFilter(cat)}
              className={`px-5 py-3 min-h-[46px] rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                wasteFilter === cat
                  ? "bg-[#1B4332] text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {filteredRecycling.map((point) => (
            <div
              key={point.id}
              className="rounded-2xl border border-slate-200 p-5 sm:p-6 bg-slate-50/70 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span
                  className={`inline-block text-xs font-extrabold px-3 py-1 rounded-lg border ${point.badgeColor}`}
                >
                  {point.type}
                </span>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase">
                    Что принимают:
                  </div>
                  <p className="text-sm text-slate-800 mt-0.5">
                    {point.accepted}
                  </p>
                </div>
                <div>
                  <div className="text-xs font-bold text-emerald-700 uppercase">
                    Как подготовить:
                  </div>
                  <p className="text-sm text-slate-600 mt-0.5">
                    {point.howToPrepare}
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-200/80">
                <div className="text-xs font-bold text-sky-700 uppercase">
                  Куда сдать:
                </div>
                <p className="text-xs sm:text-sm text-slate-700 mt-0.5 font-medium">
                  {point.where}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Полноширинная фото-секция с интерактивной эко-викториной */}
      <section className="relative overflow-hidden rounded-3xl text-white p-6 sm:p-10 shadow-2xl border border-white/10">
        <SmartImage
          src={PHOTOS.karakol}
          alt="Ущелье Каракол"
          fallbackGradient="from-[#1B4332] via-[#133A2E] to-[#005F73]"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-emerald-950/90 to-sky-950/90" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-400/20 text-amber-300">
                <Icons.Award className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-emerald-200 font-bold">
                  Интерактивная эко-викторина
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold">
                  Проверьте знания о природе Кыргызстана
                </h2>
              </div>
            </div>
            {!quizFinished && (
              <span className="px-4 py-2 rounded-xl bg-white/15 backdrop-blur-md text-sm font-extrabold shrink-0">
                {currentQ + 1} / {QUIZ_QUESTIONS.length}
              </span>
            )}
          </div>

          {!quizFinished ? (
            <div className="space-y-6">
              <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-300"
                  style={{
                    width: `${((currentQ + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                  }}
                />
              </div>

              <h3 className="text-lg sm:text-xl font-bold leading-snug">
                {QUIZ_QUESTIONS[currentQ].question}
              </h3>

              <div className="space-y-3">
                {QUIZ_QUESTIONS[currentQ].options.map((option, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrect = idx === QUIZ_QUESTIONS[currentQ].correct;
                  const isSelected = idx === selectedOption;

                  let btnStyle =
                    "bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur-md";
                  if (isAnswered) {
                    if (isCorrect) {
                      btnStyle =
                        "bg-emerald-500/40 border-emerald-300 text-white font-bold";
                    } else if (isSelected) {
                      btnStyle = "bg-rose-500/40 border-rose-300 text-white";
                    } else {
                      btnStyle = "bg-white/5 border-white/10 text-white/60";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left p-4 min-h-[54px] rounded-2xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
                    >
                      <span className="text-sm sm:text-base">{option}</span>
                      {isAnswered && isCorrect && (
                        <Icons.CheckCircle className="w-5 h-5 text-emerald-300 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 space-y-4">
                  <p className="text-sm text-emerald-100 leading-relaxed">
                    <strong className="text-amber-300">Пояснение: </strong>
                    {QUIZ_QUESTIONS[currentQ].explanation}
                  </p>
                  <div className="flex justify-end">
                    <button
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm cursor-pointer shadow-md"
                    >
                      <span>
                        {currentQ + 1 < QUIZ_QUESTIONS.length
                          ? "Следующий вопрос"
                          : "Узнать итоговый ранг"}
                      </span>
                      <Icons.ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6 space-y-5 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15">
              <div className="w-16 h-16 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center mx-auto shadow-lg">
                <Icons.Award className="w-9 h-9" />
              </div>
              <div>
                <div className="text-sm text-emerald-200 font-bold">
                  Ваш результат: {score} из {QUIZ_QUESTIONS.length}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-300 mt-1">
                  {getQuizBadge().title}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-emerald-50/90 max-w-xl mx-auto leading-relaxed">
                {getQuizBadge().desc}
              </p>
              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-white text-slate-900 hover:bg-emerald-50 font-extrabold text-sm cursor-pointer"
              >
                <Icons.RotateCcw className="w-4 h-4" />
                <span>Пройти викторину ещё раз</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// СТРАНИЦА 5: ДЕЙСТВУЙ СЕЙЧАС (ПАНОРАМА + ТРЕКЕР ПРИВЫЧЕК + ОБРАЩЕНИЕ В КР)
// ============================================================================

const ActionPage = () => {
  const [completedHabits, setCompletedHabits] = useState(() => {
    try {
      const saved = localStorage.getItem("taza_kelechek_habits_v3");
      return saved ? JSON.parse(saved) : ["bag", "energy"];
    } catch {
      return ["bag", "energy"];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "taza_kelechek_habits_v3",
        JSON.stringify(completedHabits),
      );
    } catch {
      // Игнорируем ошибку доступа к localStorage
    }
  }, [completedHabits]);

  const toggleHabit = (id) => {
    setCompletedHabits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const habitStats = useMemo(() => {
    const active = HABITS_LIST.filter((h) => completedHabits.includes(h.id));
    const points = active.reduce((sum, h) => sum + h.points, 0);
    const maxPoints = HABITS_LIST.reduce((sum, h) => sum + h.points, 0);
    const plastic = active
      .reduce((sum, h) => sum + h.plasticSavedKg, 0)
      .toFixed(2);
    const water = active.reduce((sum, h) => sum + h.waterSavedL, 0);
    const co2 = active.reduce((sum, h) => sum + h.co2SavedKg, 0).toFixed(1);
    const percent = Math.round((points / maxPoints) * 100);

    let rank = "Новичок перемен";
    if (percent >= 80) rank = "Эко-лидер Кыргызстана";
    else if (percent >= 50) rank = "Защитник природы";
    else if (percent >= 25) rank = "Осознанный горожанин";

    return { points, maxPoints, plastic, water, co2, percent, rank };
  }, [completedHabits]);

  const [city, setCity] = useState("г. Бишкек");
  const [authority, setAuthority] = useState(
    "Министерство природных ресурсов, экологии и технического надзора КР",
  );
  const [problemType, setProblemType] = useState(
    "Стихийная свалка бытового или строительного мусора",
  );
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [copied, setCopied] = useState(false);

  const problemTopics = [
    "Стихийная свалка бытового или строительного мусора",
    "Незаконная вырубка или повреждение зелёных насаждений",
    "Сжигание резины, пластика или запрещённых отходов (задымление)",
    "Загрязнение русла реки, канала или береговой линии",
    "Парковка автомобилей на газонах и в парковой зоне",
  ];

  const generatedLetter = useMemo(() => {
    const today = new Date().toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const cleanAddress =
      address.trim() || "[укажите точный адрес, улицу или ориентир]";
    const cleanName = applicantName.trim() || "[Ваши ФИО]";
    const cleanPhone = applicantPhone.trim() || "[Ваш номер телефона / email]";
    const cleanDesc =
      description.trim() ||
      "На указанном участке зафиксировано нарушение природоохранного законодательства и санитарных норм, создающее угрозу окружающей среде и здоровью жителей.";

    return `В ${authority}
От гражданина(ки) Кыргызской Республики: ${cleanName}
Контактные данные: ${cleanPhone}
Населённый пункт: ${city}

ОФИЦИАЛЬНОЕ ОБРАЩЕНИЕ (ЗАЯВЛЕНИЕ)
о нарушении экологических и санитарных норм

Уважаемые представители ведомства!

Настоящим сообщаю о выявленном экологическом нарушении по адресу: ${city}, ${cleanAddress}.
Категория обращения: ${problemType}.

Подробное описание ситуации:
${cleanDesc}

Указанная ситуация нарушает право граждан на благоприятную для жизни и здоровья окружающую среду, гарантированное Конституцией Кыргызской Республики и Законом КР «Об охране окружающей среды».

На основании изложенного прошу:
1. Провести выездную проверку по указанному адресу и зафиксировать факт нарушения.
2. Принять предусмотренные законодательством КР меры по устранению нарушения и привлечению виновных лиц к ответственности.
3. Направить письменный ответ о принятых мерах в установленный законом срок по указанным выше контактным данным.

Дата составления: ${today} г.
Подпись: _______________ / ${cleanName} /`;
  }, [
    city,
    authority,
    problemType,
    address,
    description,
    applicantName,
    applicantPhone,
  ]);

  const handleCopyLetter = async () => {
    try {
      await navigator.clipboard.writeText(generatedLetter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = generatedLetter;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([generatedLetter], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "eco_obrashchenie_kr.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-12">
      {/* Панорамный фото-баннер */}
      <PanoramicPageHeader
        photo={PHOTOS.alaArcha}
        badge="Шаг 05 • Практические действия и гражданский контроль"
        title="Действуй сейчас ради будущего КР"
        subtitle="Отмечайте свои ежедневные эко-привычки с подсчётом сэкономленных ресурсов и формируйте официальные обращения в Минприроды КР, Мэрию Бишкека или Экотехнадзор."
        metrics={[
          { label: "Ваш прогресс", value: `${habitStats.percent}%` },
          { label: "Статус", value: habitStats.rank },
        ]}
      />

      {/* Раздел 1: Трекер эко-привычек на неделю */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Трекер эко-привычек на неделю
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Отмечайте привычки — живой счётчик покажет вашу экономию пластика,
              воды и CO₂.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-800 text-white lg:min-w-[420px] shadow-md">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs uppercase tracking-wider text-emerald-200 font-bold">
                Ваш ранг
              </span>
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-amber-400 text-slate-950">
                {habitStats.rank}
              </span>
            </div>
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-2xl font-extrabold">
                {habitStats.points} / {habitStats.maxPoints} баллов
              </span>
              <span className="text-sm font-bold text-emerald-200">
                {habitStats.percent}%
              </span>
            </div>
            <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden mb-3.5">
              <div
                className="h-full bg-amber-400 transition-all duration-300"
                style={{ width: `${habitStats.percent}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs text-emerald-100 pt-2 border-t border-white/15">
              <div>
                <span className="block text-emerald-300/80">Пластик</span>
                <strong className="text-sm">
                  -{habitStats.plastic} кг/нед
                </strong>
              </div>
              <div>
                <span className="block text-emerald-300/80">Вода</span>
                <strong className="text-sm">-{habitStats.water} л/нед</strong>
              </div>
              <div>
                <span className="block text-emerald-300/80">Выбросы CO₂</span>
                <strong className="text-sm">-{habitStats.co2} кг/нед</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {HABITS_LIST.map((habit) => {
            const isChecked = completedHabits.includes(habit.id);
            return (
              <button
                key={habit.id}
                type="button"
                onClick={() => toggleHabit(habit.id)}
                className={`p-4 sm:p-5 min-h-[78px] rounded-2xl border-2 text-left transition-all cursor-pointer flex items-start gap-4 ${
                  isChecked
                    ? "bg-emerald-50/90 border-emerald-500 shadow-xs"
                    : "bg-slate-50/70 border-slate-200 hover:border-emerald-300"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isChecked
                      ? "bg-emerald-700 text-white shadow-xs"
                      : "bg-white border-2 border-slate-300"
                  }`}
                >
                  {isChecked && <Icons.Check className="w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className={`text-sm sm:text-base font-bold ${
                        isChecked ? "text-emerald-950" : "text-slate-800"
                      }`}
                    >
                      {habit.title}
                    </h3>
                    <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-lg shrink-0">
                      +{habit.points}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {habit.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Раздел 2: Генератор официального обращения в госорганы КР */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-2xl bg-sky-100 text-sky-800">
            <Icons.FileText className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Гражданский инструмент
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Генератор официального обращения в госорганы КР
            </h2>
          </div>
        </div>
        <p className="text-slate-600 text-sm sm:text-base mb-8">
          Выберите адресата (Минприроды КР, Мэрию Бишкека или Службу
          экологического и технического надзора), тему нарушения и скачайте
          готовый текст заявления.
        </p>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                1. Адресат обращения
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  "Министерство природных ресурсов, экологии и технического надзора КР",
                  "Мэрия города Бишкек (Муниципальная инспекция)",
                  "Служба экологического и технического надзора при МПРЭТН КР",
                ].map((auth) => (
                  <button
                    key={auth}
                    type="button"
                    onClick={() => setAuthority(auth)}
                    className={`p-3.5 min-h-[48px] rounded-xl border-2 text-left text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      authority === auth
                        ? "bg-[#1B4332] text-white border-[#1B4332] shadow-xs"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400"
                    }`}
                  >
                    {auth}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                2. Тема нарушения (выберите в 1 клик)
              </label>
              <div className="flex flex-wrap gap-2">
                {problemTopics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setProblemType(topic)}
                    className={`px-3.5 py-2.5 min-h-[42px] rounded-xl border text-left text-xs font-bold transition-all cursor-pointer ${
                      problemType === topic
                        ? "bg-sky-700 text-white border-sky-700 shadow-xs"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-400"
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Город или область
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full p-3 min-h-[46px] rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:border-emerald-600"
                >
                  <option>г. Бишкек</option>
                  <option>г. Ош</option>
                  <option>Иссык-Кульская область</option>
                  <option>Чуйская область</option>
                  <option>Джалал-Абадская область</option>
                  <option>Нарынская область</option>
                  <option>Таласская область</option>
                  <option>Баткенская область</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Точный адрес / ориентир
                </label>
                <input
                  type="text"
                  placeholder="ул. Ахунбаева / Малдыбаева"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full p-3 min-h-[46px] rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Краткое описание ситуации
              </label>
              <textarea
                rows="3"
                placeholder="Опишите, что именно происходит и когда замечено нарушение..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Ваши ФИО
                </label>
                <input
                  type="text"
                  placeholder="Асанов Асан Асанович"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full p-3 min-h-[46px] rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                  Телефон / Email
                </label>
                <input
                  type="text"
                  placeholder="+996 (___) __-__-__"
                  value={applicantPhone}
                  onChange={(e) => setApplicantPhone(e.target.value)}
                  className="w-full p-3 min-h-[46px] rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="text-xs font-bold uppercase text-slate-500">
                Готовый документ:
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLetter}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer shadow-sm"
                >
                  {copied ? (
                    <>
                      <Icons.Check className="w-4 h-4" />
                      <span>Скопировано!</span>
                    </>
                  ) : (
                    <>
                      <Icons.Copy className="w-4 h-4" />
                      <span>Копировать в 1 клик</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold transition-all cursor-pointer shadow-sm"
                >
                  <Icons.Download className="w-4 h-4" />
                  <span>Скачать .txt</span>
                </button>
              </div>
            </div>

            <div className="flex-1 rounded-2xl bg-slate-50 border border-slate-300 p-5 sm:p-6 font-mono text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed shadow-inner overflow-x-auto">
              {generatedLetter}
            </div>

            <div className="mt-3 flex items-start gap-2 text-xs text-slate-500">
              <Icons.Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <span>
                Совет: приложите к заявлению 2–3 фотографии с места нарушения —
                это ускорит выезд экологической инспекции.
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// ГЛАВНЫЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ (ЭРГОНОМИЧНАЯ НАВИГАЦИЯ + ПЛАВНЫЕ ПЕРЕХОДЫ)
// ============================================================================

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [scrollTarget, setScrollTarget] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const routeProgressPercent = useMemo(() => {
    const idx = PAGES_CONFIG.findIndex((p) => p.id === activePage);
    return Math.round(((idx + 1) / PAGES_CONFIG.length) * 100);
  }, [activePage]);

  const handleNavigate = (pageId, targetSection = null) => {
    setActivePage(pageId);
    setScrollTarget(targetSection);
    if (!targetSection) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderCurrentPage = () => {
    switch (activePage) {
      case "nature":
        return <NaturePage />;
      case "challenges":
        return <ChallengesPage scrollTarget={scrollTarget} />;
      case "society":
        return <SocietyPage />;
      case "action":
        return <ActionPage />;
      case "home":
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F5F3] text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-950 pb-24 lg:pb-0">
      <style>{`
        @keyframes pageFadeSlideUp {
          0% {
            opacity: 0;
            transform: translateY(16px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-page-enter {
          animation: pageFadeSlideUp 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* ВЕРХНЯЯ СТЕКЛЯННАЯ ПАНЕЛЬ НАВИГАЦИИ */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
            <button
              onClick={() => handleNavigate("home")}
              className="flex items-center gap-3 text-left group cursor-pointer shrink-0 min-h-[44px]"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#1B4332] to-[#0077B6] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <Icons.Mountain className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                  Таза <span className="text-[#1B4332]">Келечек</span>
                </div>
                <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                  Экология и общество КР
                </div>
              </div>
            </button>

            <nav
              aria-label="Основная навигация"
              className="hidden lg:flex items-center gap-1.5 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/70"
            >
              {PAGES_CONFIG.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#1B4332] text-white shadow-md shadow-emerald-950/20 scale-[1.01]"
                        : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
                    }`}
                  >
                    <span
                      className={`text-[11px] font-extrabold px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? "bg-amber-400 text-slate-950"
                          : "bg-slate-200/80 text-slate-600"
                      }`}
                    >
                      {item.step}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? "text-emerald-200" : "text-slate-400"
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 lg:hidden">
              <span className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900">
                Шаг {PAGES_CONFIG.find((p) => p.id === activePage)?.step} / 05
              </span>
              {activePage !== "action" && (
                <button
                  onClick={() => handleNavigate("action")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-xl bg-[#1B4332] text-white text-xs font-extrabold shadow-xs cursor-pointer"
                >
                  <Icons.Leaf className="w-3.5 h-3.5 text-amber-300" />
                  <span>Действовать</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Полоса прогресса маршрута внизу шапки */}
        <div className="w-full h-1 bg-slate-200/70 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#1B4332] via-teal-600 to-amber-400 transition-all duration-500 ease-out"
            style={{ width: `${routeProgressPercent}%` }}
          />
        </div>
      </header>

      {/* ОСНОВНОЙ КОНТЕНТ */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12">
        <div key={activePage} className="animate-page-enter">
          {renderCurrentPage()}
          <PageSequentialNav
            currentPageId={activePage}
            onNavigate={handleNavigate}
          />
        </div>
      </main>

      {/* ПЛАВАЮЩАЯ КНОПКА «НАВЕРХ ↑» */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Вернуться наверх"
          className="fixed right-4 bottom-24 lg:bottom-8 lg:right-8 z-40 inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-2xl bg-slate-900/90 hover:bg-[#1B4332] text-white text-xs sm:text-sm font-extrabold shadow-xl backdrop-blur-md border border-white/15 transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
        >
          <span>Наверх</span>
          <Icons.ArrowUp className="w-4 h-4 text-amber-300" />
        </button>
      )}

      {/* НИЖНЯЯ МОБИЛЬНАЯ ПАНЕЛЬ НАВИГАЦИИ ПОД БОЛЬШОЙ ПАЛЕЦ */}
      <nav
        aria-label="Мобильная навигация"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-slate-200 shadow-[0_-6px_24px_rgba(15,23,42,0.08)] px-1.5 py-1.5"
      >
        <div className="grid grid-cols-5 gap-1 max-w-lg mx-auto">
          {PAGES_CONFIG.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`flex flex-col items-center justify-center py-2 px-1 min-h-[56px] rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#1B4332] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 active:bg-slate-200"
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? "text-amber-300" : "text-slate-500"
                  }`}
                />
                <span className="text-[10px] sm:text-xs font-extrabold mt-1 leading-tight truncate max-w-full">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ПОДВАЛ САЙТА */}
      <footer className="bg-[#091F1A] text-emerald-100/80 border-t border-emerald-900/60 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-white">
                <div className="w-9 h-9 rounded-xl bg-emerald-700 flex items-center justify-center">
                  <Icons.Mountain className="w-5 h-5" />
                </div>
                <span className="text-lg font-extrabold">Таза Келечек</span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-200/75 leading-relaxed">
                Образовательно-практический портал об экологии, устойчивом
                развитии и роли общества в сохранении природного наследия
                Кыргызской Республики.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                Разделы портала
              </h4>
              <ul className="space-y-2 text-sm">
                {PAGES_CONFIG.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavigate(item.id)}
                      className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors cursor-pointer py-0.5"
                    >
                      <span className="text-xs font-bold text-emerald-400">
                        {item.step}.
                      </span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Наш общий дом — Кыргызстан
              </h4>
              <p className="text-xs sm:text-sm text-emerald-200/75 leading-relaxed">
                Сохраним ледники Тянь-Шаня, чистоту Иссык-Куля и воздух наших
                городов для будущих поколений.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 bg-white/5 px-3.5 py-2 rounded-xl border border-white/10">
                <Icons.ShieldAlert className="w-4 h-4" />
                <span>Берегите природу Кыргызстана</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-200/60">
            <span>
              © {new Date().getFullYear()} Таза Келечек — Экология и общество
              Кыргызстана
            </span>
            <span>Создано для развития экологической культуры в КР</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
