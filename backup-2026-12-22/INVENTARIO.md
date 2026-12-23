# Respaldo ngro.store — 2026-12-22

Inventario en vivo antes de tocar producción. Sin secretos.

## R2
- Bucket origen: `paginas` (32 objetos HTML, 9.389.941 bytes).
- Copia verificada: bucket `paginas-backup-2026-12-22`, 32/32 objetos con tamaño y etag idénticos al origen.
- La descarga directa por el conector se truncaba; la copia se hizo servidor-a-servidor dentro de Cloudflare.

## Workers
- Dominios: ngro.store, *.ngro.store y test-r2.ngro.store -> `r2-router`.
- Scripts: hermes-vision-relay, hub-router, ngro-root, r2-router, signalfoundry-site, syntaxwealth-site. `hermes-vision-relay` no tocar.

## DNS (43 registros)
- CNAME actualizacion.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME archivo.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME aurora.ngro.store -> aurora-3go.pages.dev (proxied=True)
- CNAME aurumvault.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME carbonemerald.ngro.store -> carbonemerald.pages.dev (proxied=True)
- CNAME cpa-landing.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME finanai.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME giftdrop.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME gildedecho.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME innercircle.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME lootvault.ngro.store -> lootvault.pages.dev (proxied=True)
- CNAME lootvibe.ngro.store -> lootvibe-3mk.pages.dev (proxied=True)
- CNAME lootwave.ngro.store -> lootwave.pages.dev (proxied=True)
- CNAME midnight.ngro.store -> midnight-7za.pages.dev (proxied=True)
- CNAME nebulafortune.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME netpulse.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME nexusearn.ngro.store -> nexusearn.pages.dev (proxied=True)
- CNAME p2e1.ngro.store -> p2e1.pages.dev (proxied=True)
- CNAME p2e2.ngro.store -> p2e2.pages.dev (proxied=True)
- CNAME p2e3.ngro.store -> p2e3.pages.dev (proxied=True)
- CNAME p2e.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME pulsetrade.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME queststream.ngro.store -> queststream.pages.dev (proxied=True)
- CNAME redcarpetintel.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME rewardhub.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME seguridad.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME signalfoundry.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME sorteo.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME soundwealth.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME syntaxwealth.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME tradevibe.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME vi-financiera.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME wealthnode.ngro.store -> p2e.pages.dev (proxied=True)
- CNAME www.ngro.store -> ngro-web.pages.dev (proxied=True)
- MX ngro.store -> route3.mx.cloudflare.net (proxied=False)
- MX ngro.store -> route2.mx.cloudflare.net (proxied=False)
- MX ngro.store -> route1.mx.cloudflare.net (proxied=False)
- TXT cf2024-1._domainkey.ngro.store -> (DKIM público omitido en este resumen) (proxied=False)
- TXT _dmarc.ngro.store -> "v=DMARC1; p=none; rua=mailto:contact@ngro.store; adkim=s; aspf=s" (proxied=False)
- TXT ngro.store -> "v=spf1 include:_spf.mx.cloudflare.net ~all" (proxied=False)
- AAAA *.ngro.store -> 100:: (proxied=True)
- AAAA ngro.store -> 100:: (proxied=True)
- AAAA test-r2.ngro.store -> 100:: (proxied=True)

## Pages (16 proyectos, ninguno conectado a Git)
- p2e: p2e.pages.dev, actualizacion.ngro.store, archivo.ngro.store, aurumvault.ngro.store, cpa-landing.ngro.store, finanai.ngro.store, giftdrop.ngro.store, gildedecho.ngro.store, innercircle.ngro.store, nebulafortune.ngro.store, netpulse.ngro.store, p2e.ngro.store, pulsetrade.ngro.store, redcarpetintel.ngro.store, rewardhub.ngro.store, seguridad.ngro.store, signalfoundry.ngro.store, sorteo.ngro.store, soundwealth.ngro.store, syntaxwealth.ngro.store, tradevibe.ngro.store, vi-financiera.ngro.store, wealthnode.ngro.store
- ngro-web: ngro-web.pages.dev
- vi-financiera: vi-financiera.pages.dev
- cpa-landing: cpa-landing-6pj.pages.dev
- p2e3: p2e3.pages.dev, p2e3.ngro.store
- p2e2: p2e2.pages.dev, p2e2.ngro.store
- p2e1: p2e1.pages.dev, p2e1.ngro.store
- queststream: queststream.pages.dev, queststream.ngro.store
- nexusearn: nexusearn.pages.dev, nexusearn.ngro.store
- midnight: midnight-7za.pages.dev, midnight.ngro.store
- lootwave: lootwave.pages.dev, lootwave.ngro.store
- lootvibe: lootvibe-3mk.pages.dev, lootvibe.ngro.store
- lootvault: lootvault.pages.dev, lootvault.ngro.store
- carbonemerald: carbonemerald.pages.dev, carbonemerald.ngro.store
- aurora: aurora-3go.pages.dev, aurora.ngro.store
- investpro2026: investpro2026.pages.dev

## Ajustes zona
- SSL full, always_use_https off, TLS mínimo 1.0

## Objetos R2 (key, bytes, etag)
- actualizacion.html · 245519 · a4e68ded4e09372953cb02d547be7ad7
- archivo.html · 249035 · 90acc8bf7edd25399a3c6c930d3100eb
- aurora.html · 406455 · dcfc1488787179a45a8e9402826e4f9a
- aurumvault.html · 307052 · 7f109ba0bfea5a13ad9635f0166f38d5
- carbonemerald.html · 403529 · 1a0887e24422b1f854536bce778c691b
- giftdrop.html · 258260 · 111ae03be4d099fcbc7769b9bfbf5532
- gildedecho.html · 309031 · 9ca1225b18b3391637293ccde4fd6e99
- index.html · 8206 · 5629a76540d1332076b7402ec7b9ba6b
- innercircle.html · 250950 · fa733567e7ebc9b05ebe277d092fc8d5
- lootvault.html · 429643 · 081be1821dcf6431722384c2a6f8e7ec
- lootvibe.html · 310367 · fa81f2399703cb17186989b0659c5271
- lootwave.html · 430615 · 4fcfc6a44bccaa757028131fd7b284ec
- midnight.html · 432198 · a81aef6ea13a0db96be2870a797c96b8
- nebulafortune.html · 296150 · fb1cf03ee80bcf56d4ca1b416e1b73c0
- netpulse.html · 242932 · 8c48662aac193a99ad0d4a26e1d2ae53
- nexusearn.html · 298112 · 16e655c82d0deec84e6fa3780511af10
- p2e.html · 299871 · b33b72eb8026232f4bb5f23892dae9aa
- p2e1.html · 316760 · db600b92c53e8078d31a0ecb8b2c8771
- p2e2.html · 310395 · a8bdaf89e0749446a970c403a033b3f2
- p2e3.html · 434979 · 6ae07bc43341f288313075b930903b65
- pulsetrade.html · 315900 · 4218583fa7ee18f82fde5a55db9bbfd3
- queststream.html · 308297 · f4f591f866855eb700e3b0b1ba478841
- redcarpetintel.html · 302866 · 20208e4ae715545544db1abe0c64553a
- rewardhub.html · 255785 · 0129cd86bc501e589653bec1dc230b00
- seguridad.html · 240992 · e6333c91fd616e6bed1e16947bd85d58
- signalfoundry.html · 278922 · f8398b253ea89567682a0a89ac4ddbff
- sorteo.html · 243014 · 9a5ec9c36f8eeace338aab995a890d21
- soundwealth.html · 306321 · 6b26c45fafe0526c918ab6e0c1d34b46
- syntaxwealth.html · 316446 · 6b7013e8c439d1e3324d1d776aa74880
- test-r2.html · 171 · 33799f62074328ed8c2eaf4189aa1e61
- tradevibe.html · 286638 · 7473c78ee51fee62fa0e9df2c04f9062
- wealthnode.html · 294530 · c7b03b37ec247b71bcf2d198866a9419
