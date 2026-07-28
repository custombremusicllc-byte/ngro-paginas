# ngro-paginas — 33 Landing Pages

Repositorio con todas las páginas del ecosistema **ngro.store**.  
Desplegadas en **Cloudflare Pages**. Cada carpeta contiene el `index.html` listo para deploy.

## Estructura

```
paginas/
├── cpa-giftdrop/          → https://giftdrop.ngro.store
├── cpa-innercircle/       → https://innercircle.ngro.store
├── cpa-netpulse/          → https://netpulse.ngro.store
├── cpa-rewardhub/         → https://rewardhub.ngro.store
├── cpa-seguridad/         → https://seguridad.ngro.store
├── cpa-actualizacion/     → https://actualizacion.ngro.store
├── cpa-archivo/           → https://archivo.ngro.store
├── cpa-sorteo/            → https://sorteo.ngro.store
├── juego-aurora/          → https://aurora.ngro.store
├── juego-carbon-emerald/  → https://carbonemerald.ngro.store
├── juego-lootvault/       → https://lootvault.ngro.store
├── juego-lootvibe/        → https://lootvibe.ngro.store
├── juego-lootwave-active/ → https://lootwave.ngro.store
├── juego-midnight/        → https://midnight.ngro.store
├── juego-nexusearn/       → https://nexusearn.ngro.store
├── juego-queststream/     → https://queststream.ngro.store
├── juego-p2e-*            → https://p2e1/p2e2/p2e3.ngro.store
├── hub/                   → 11 páginas de finanzas + sitemap + Worker
│   ├── signalfoundry/     → https://signalfoundry.ngro.store
│   ├── syntaxwealth/      → https://syntaxwealth.ngro.store
│   ├── aurumvault/        → https://aurumvault.ngro.store
│   ├── gildedecho/        → https://gildedecho.ngro.store
│   ├── nebulafortune/     → https://nebulafortune.ngro.store
│   ├── pulsetrade/        → https://pulsetrade.ngro.store
│   ├── redcarpetintel/    → https://redcarpetintel.ngro.store
│   ├── soundwealth/       → https://soundwealth.ngro.store
│   ├── tradevibe/         → https://tradevibe.ngro.store
│   ├── wealthnode/        → https://wealthnode.ngro.store
│   ├── finanai/           → https://finanai.ngro.store
│   ├── cpa-landing/       → https://cpa-landing.ngro.store
│   ├── vi-financiera/     → https://vi-financiera.ngro.store
│   └── _worker.js         → Router Worker de Cloudflare
└── investpro2026/         → https://investpro2026.pages.dev
```

## Cómo funciona

### Páginas standalone (8 CPA + 11 Juegos)
Cada una es su **propio proyecto en Cloudflare Pages**. Tienen su CNAME DNS apuntando de `[nombre].ngro.store` → `[project].pages.dev`.

Para deploy:
```bash
npx wrangler pages deploy paginas/cpa-giftdrop --project-name=giftdrop
```

### Páginas hub (13: 11 finanzas + 2 nuevas)
Todas comparten el **proyecto `p2e`** en Cloudflare Pages.  
Un Worker (`hub/_worker.js`) enruta cada subdominio a su subcarpeta correspondiente.

Para deploy:
```bash
npx wrangler pages deploy paginas/hub --project-name=p2e
```

### DNS
Todos los CNAMEs tienen **proxy Orange Cloud** activado. Esto permite que Cloudflare Web Analytics se inyecte automáticamente en las páginas standalone. El Worker inyecta analytics en las páginas hub.

## Redes de anuncios inyectadas

Cada página incluye entre 2 y 4 redes de anuncios:
- **Adsterra** — banners + popunder
- **ylliX** — popunder dinámico
- **Adcash** — pop/social bar
- **Zeydoo** — CPA smartlink
- **Freecash** — CPA offers (ref: 11GDWH)
- **Afiliados ocultos:** Kashkick, Swagbucks, ySense, Timebucks, Earnably, Gain.gg, PrizeRebel, GG2U, Loot.tv, Hideout.tv, RewardXP
- **Enlaces de escape:** marginboats.guru, effectivecpmnetwork, data527.click, omg10.com

## SEO

- **Sitemap:** https://p2e.ngro.store/sitemap.xml (32 URLs)
- **robots.txt:** https://p2e.ngro.store/robots.txt
- **IndexNow key:** ngro-store-indexnow
- **Google Search Console + Bing Webmaster Tools:** pendiente de verificación

## Analytics

Cloudflare Web Analytics configurado en 32/33 páginas.  
Dashboard: Cloudflare → Web Analytics → ngro.store

## Cómo contribuir

1. Clona este repo
2. Edita el `index.html` de la página que quieras modificar
3. Haz commit y push
4. El dueño del proyecto revisa y redeploya con `wrangler pages deploy`

**⚠️ NO incluyas claves API, tokens ni credenciales en los commits.**  
Las claves se configuran como variables de entorno en Cloudflare o en `.cf-env` local.
