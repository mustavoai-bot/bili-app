# bili: hammasi bir joyda

Telegram'dan alohida ishlaydigan **bili** veb-ilovasi. U Google'da topiladi, telefonga o'rnatiladi va Google akkaunt orqali kiriladi.

- **Frontend:** React 18 (JSX) + Vite, `frontend/` papkasida
- **Backend:** Django 5 (Python), `backend/` papkasida
- **Bo'limlar:** 28 ta. Kinolar, bepul kinolar, musiqa, TV, kitoblar (ilova ichida o'qish), hikoyalar, ob-havo, valyuta, namoz vaqtlari, yangiliklar, omad o'yinlari, kino viktorina, viktorina, haydovchilik testi, xotira o'yini, Mafia, Bunker, Store, atirlar, taom yetkazish, retseptlar, kaloriya, xarajatlar, hujjatlar, reklama, donat, bonus va reyting, yordam. Bulardan tashqari profil va admin panel bor.
- **Telefonga o'rnatish (PWA):** Profil → "Ilovani o'rnatish". Android va iPhone'da oddiy ilova kabi ochiladi, internet bo'lmasa ham ishga tushadi.
- **Kirish:** Google akkaunt. Kirmagan foydalanuvchining ma'lumotlari faqat uning telefonida saqlanadi.
- **Buyurtmalar** bazaga yoziladi va Telegram orqali **ikkala adminga** (5108948598 va 888080245) keladi.

---

## 1. Kompyuterda ishga tushirish

Kerak bo'ladi: **Python 3.11+** va **Node.js 20+**.

```bash
# 1-terminal: backend
cd backend
pip install -r requirements.txt
copy .env.example .env        # Mac/Linux: cp .env.example .env
python manage.py migrate
python manage.py runserver

# 2-terminal: frontend
cd frontend
npm install
npm run dev
```

Brauzerda **http://localhost:5173** ni oching.

Hamma narsani bitta manzildan ochish uchun avval `cd frontend && npm run build` buyrug'ini bajaring, keyin **http://localhost:8000** ni oching.

---

## 2. Internetga joylash (Render.com, bepul)

1. Loyihani GitHub'ga yuklang. `.env` fayli `.gitignore` sababli yuklanmaydi, bu shunday bo'lishi kerak.
2. **render.com** saytiga GitHub orqali kiring va **New → Blueprint** ni tanlang. Repozitoriyni tanlasangiz, Render `render.yaml` faylini o'zi o'qiydi.
3. Render quyidagi qiymatlarni so'raydi:
   - `GOOGLE_CLIENT_ID`: 3-bo'limga qarang.
   - `TELEGRAM_BOT_TOKEN`: @BotFather bergan token.
   - `ADMIN_EMAILS`: admin panelga kiradigan Gmail manzillar, vergul bilan ajratiladi.
   - `DATABASE_URL`: bepul PostgreSQL manzili. **neon.tech** saytida baza ochib, ulanish satrini (connection string) nusxalang.
4. **Apply** tugmasini bosing. Bir necha daqiqadan keyin sayt `https://bili.onrender.com` (yoki boshqa nomli) manzilda ochiladi.

> ⚠️ `DATABASE_URL` berilmasa, ilova SQLite bilan ishlaydi. Render'ning bepul tarifida bu baza har qayta ishga tushirishda o'chib ketadi. Shuning uchun Neon (bepul) bazasini ulang.

O'z domeningiz bo'lsa (masalan, bili.uz), Render → Settings → Custom Domain bo'limida ulang. Keyin `ALLOWED_HOSTS` va `CSRF_TRUSTED_ORIGINS` ga shu domenni qo'shing.

---

## 3. Google bilan kirishni sozlash

1. **console.cloud.google.com** ni oching va yangi loyiha yarating, nomi "bili".
2. **APIs & Services → OAuth consent screen** bo'limiga o'ting. External ni tanlang, ilova nomi "bili" va email manzilingizni kiriting.
3. **Credentials → Create credentials → OAuth client ID** ni bosing, turi **Web application**.
4. **Authorized JavaScript origins** maydoniga sayt manzilingizni yozing, masalan `https://bili.onrender.com`. Kompyuterda sinash uchun `http://localhost:5173` va `http://localhost:8000` ni ham qo'shing.
5. Berilgan **Client ID** ni (`....apps.googleusercontent.com`) Render'dagi `GOOGLE_CLIENT_ID` maydoniga qo'ying.

---

## 4. Google qidiruvida chiqishi uchun

1. **search.google.com/search-console** ni oching, **Add property** ni bosing va sayt manzilingizni kiriting.
2. Saytga egalik qilishingizni tasdiqlang. Eng osoni DNS yoki HTML-teg usuli: tegni `frontend/index.html` ga qo'shib, qayta joylaysiz.
3. **Sitemaps** bo'limida `sitemap.xml` ni yuboring.
4. `frontend/public/robots.txt` va `frontend/public/sitemap.xml` fayllaridagi `bili.onrender.com` ni o'z manzilingizga almashtiring. Render'da `VITE_SITE_URL` o'zgaruvchisini ham qo'shing.

Saytning Google'da paydo bo'lishiga odatda bir necha kundan 2 haftagacha vaqt ketadi.

---

## 5. Admin

- **Ilova ichidagi admin panel:** Profil → Admin panel. Bu tugma `ADMIN_EMAILS` dagi Google akkauntlarga ko'rinadi. Parol kerak emas. Panelda buyurtmalar (holatini o'zgartirish mumkin), adminga kelgan xabarlar, reklama so'rovlari, hamma ko'radigan e'lonlar va statistika bor.
- **To'liq Django paneli** `/django-admin/` manzilida. Unga kirish uchun serverda bir marta `python manage.py createsuperuser` buyrug'ini bajaring. Parolni shu buyruq so'raganda o'zingiz o'ylab topasiz.

## 6. Ma'lumot manbalari (bepul, kalit kerak emas)

Ob-havo: Open-Meteo · Valyuta: O'zbekiston Markaziy banki · Namoz vaqti: Aladhan (Hanafiy) · Yangiliklar: Kun.uz RSS · Musiqa parchalari: Deezer · Bepul kinolar: archive.org · Kitoblar: Wikisource.
