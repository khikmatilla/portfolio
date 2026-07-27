# Deploy — Ubuntu server + Docker + Cloudflare Tunnel

Bu setup'da port ochish, public IP yoki SSL sertifikat kerak EMAS.
Cloudflare Tunnel serverdan Cloudflare'ga o'zi ulanadi.

## 1. Cloudflare'da tunnel yaratish (dashboard orqali — eng oson)

1. Cloudflare Zero Trust panelini oching: https://one.dash.cloudflare.com
2. Chapdan **Networks -> Tunnels -> Create a tunnel**
3. Tunnel turi: **Cloudflared** -> nom bering (masalan `portfolio`) -> Save
4. "Install connector" bosqichida ekranda uzun **token** ko'rinadi
   (`eyJ...` bilan boshlanadi). Uni nusxalab oling — pastda kerak bo'ladi.
5. **Public Hostnames -> Add a public hostname:**
   - Subdomain/Domain: domeningizni tanlang (masalan `sizning-domain.uz`)
   - Service **Type: HTTP**
   - Service **URL: portfolio:80**   <-- container nomi + ichki port
   - Save

> DNS record Cloudflare tomonidan avtomatik yaratiladi. Qo'lda A record kerak emas.

## 2. Serverda token'ni .env faylga yozish

```bash
cd ~/projects/hikmatilla-portfolio
echo 'TUNNEL_TOKEN=BU_YERGA_TOKENNI_QOYING' > .env
chmod 600 .env
```

## 3. Ishga tushirish

```bash
docker compose up -d --build
```

Tekshirish:

```bash
docker compose ps                 # ikkala container "running" bo'lsin
docker compose logs -f cloudflared   # "Registered tunnel connection" ko'rinsa - OK
```

Bir necha soniyada domeningiz HTTPS bilan ochiladi (SSL'ni Cloudflare beradi).

## 4. Yangilash (kod o'zgargach)

Yangi fayllarni serverga ko'chiring, so'ng:

```bash
cd ~/projects/hikmatilla-portfolio
docker compose up -d --build
```

## Foydali buyruqlar

```bash
docker compose logs -f            # barcha loglar
docker compose restart            # qayta ishga tushirish
docker compose down               # to'xtatish
```

## Muammolarni bartaraf qilish

- **502 Bad Gateway** -> cloudflared portfolio container'ga ulana olmayapti.
  Public Hostname'da Service URL aynan `portfolio:80` ekanini tekshiring.
- **Tunnel ulanmayapti** -> `.env` dagi token to'g'ri va to'liq nusxalanganini tekshiring:
  `docker compose logs cloudflared`
- **Eski versiya ko'rinyapti** -> brauzer cache yoki Cloudflare cache.
  Cloudflare -> Caching -> "Purge Everything".

## Local'da tekshirish (ixtiyoriy, tunnel'siz)

`docker-compose.yml` dagi `portfolio` xizmatida `ports: - "8080:80"` ni oching,
keyin `docker compose up -d portfolio` va brauzerda `http://localhost:8080`.
