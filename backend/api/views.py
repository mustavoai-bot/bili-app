"""
bili API.

Barcha javoblar JSON. Foydalanuvchi Google orqali kiradi, keyin Django sessiyasi
(cookie) bilan ishlaydi. POST so'rovlar CSRF tokeni bilan keladi (X-CSRFToken).
"""
import html
import json
import logging
import re
import xml.etree.ElementTree as ET
from datetime import date, datetime

import requests
from django.conf import settings
from django.contrib.auth import get_user_model, login, logout
from django.core.cache import cache
from django.db import transaction
from django.http import HttpResponse, JsonResponse
from django.shortcuts import get_object_or_404
from django.template import TemplateDoesNotExist
from django.template.loader import render_to_string
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_http_methods, require_POST

from .models import AdRequest, Feedback, News, Order, Profile

log = logging.getLogger("bili")
User = get_user_model()
HTTP = requests.Session()
HTTP.headers["User-Agent"] = "bili-app/1.0"
TIMEOUT = 12

# ------------------------------------------------------------------ yordamchilar


def body(request):
    try:
        return json.loads(request.body or b"{}")
    except (ValueError, UnicodeDecodeError):
        return {}


def err(msg, status=400):
    return JsonResponse({"ok": False, "error": msg}, status=status)


def is_admin(user):
    if not user.is_authenticated:
        return False
    return user.is_staff or (user.email or "").lower() in settings.ADMIN_EMAILS


def tg_send(text):
    """Barcha Telegram adminlarga xabar yuboradi. Yetib borganlar sonini qaytaradi."""
    if not settings.TELEGRAM_BOT_TOKEN:
        log.warning("TELEGRAM_BOT_TOKEN yo'q: xabar faqat bazada saqlandi")
        return 0
    sent = 0
    for chat in settings.TELEGRAM_ADMIN_IDS:
        try:
            r = HTTP.post(
                f"https://api.telegram.org/bot{settings.TELEGRAM_BOT_TOKEN}/sendMessage",
                json={"chat_id": chat, "text": text, "parse_mode": "HTML", "disable_web_page_preview": True},
                timeout=TIMEOUT,
            )
            sent += 1 if r.ok else 0
        except requests.RequestException as e:
            log.warning("Telegram %s: %s", chat, e)
    return sent


def esc(s):
    return html.escape(str(s or ""), quote=False)


def cached(key, ttl, fn):
    val = cache.get(key)
    if val is not None:
        return val
    val = fn()
    if val is not None:
        cache.set(key, val, ttl)
    return val


def profile_json(user):
    p = user.profile
    return {
        "ok": True,
        "user": {
            "email": user.email,
            "name": p.name,
            "picture": p.picture,
            "admin": is_admin(user),
            "ref": p.ref_code,
            "referrals": p.referrals.count(),
        },
        "state": p.state,
        "pending": p.pending_points,
    }


# ------------------------------------------------------------------ sahifa


def spa(request):
    """React ilovasi (frontend/dist/index.html)."""
    try:
        return HttpResponse(render_to_string("index.html", request=request))
    except TemplateDoesNotExist:
        return HttpResponse(
            "<h1>bili</h1><p>React ilovasi hali yig'ilmagan: <code>cd frontend && npm run build</code></p>",
            status=503,
        )


@ensure_csrf_cookie
@require_GET
def config(request):
    data = {"googleClientId": settings.GOOGLE_CLIENT_ID, "loggedIn": request.user.is_authenticated}
    if request.user.is_authenticated:
        data.update(profile_json(request.user))
    return JsonResponse(data)


# ------------------------------------------------------------------ kirish


@require_POST
def auth_google(request):
    d = body(request)
    token = d.get("credential", "")
    if not settings.GOOGLE_CLIENT_ID:
        return err("Google kirish sozlanmagan (GOOGLE_CLIENT_ID)", 503)
    try:
        from google.auth.transport import requests as g_requests
        from google.oauth2 import id_token

        info = id_token.verify_oauth2_token(token, g_requests.Request(), settings.GOOGLE_CLIENT_ID)
    except Exception as e:  # noqa: BLE001 — har qanday tekshiruv xatosi
        log.info("Google token rad etildi: %s", e)
        return err("Google tokeni noto'g'ri", 401)
    if not info.get("email_verified"):
        return err("Email tasdiqlanmagan", 401)

    email = info["email"].lower()
    with transaction.atomic():
        user, created = User.objects.get_or_create(username=email, defaults={"email": email})
        p, p_new = Profile.objects.get_or_create(user=user)
        p.name = p.name or (info.get("given_name") or info.get("name") or "")[:60]
        p.picture = info.get("picture", "")[:200]
        # Taklif havolasi: yangi foydalanuvchi +20, taklif qilgan +50
        ref = str(d.get("ref") or "")[:12]
        if p_new and ref:
            inviter = Profile.objects.filter(ref_code=ref).exclude(pk=p.pk).first()
            if inviter:
                p.referred_by = inviter
                p.pending_points += 20
                inviter.pending_points += 50
                inviter.save(update_fields=["pending_points"])
        p.save()
    login(request, user)
    return JsonResponse(profile_json(user))


@require_POST
def auth_logout(request):
    logout(request)
    return JsonResponse({"ok": True})


@require_GET
def me(request):
    if not request.user.is_authenticated:
        return err("Kirilmagan", 401)
    return JsonResponse(profile_json(request.user))


@require_http_methods(["PUT", "POST"])
def state(request):
    """Ilova holatini saqlaydi. pending_points ilovaga berilgan bo'lsa nolga tushadi."""
    if not request.user.is_authenticated:
        return err("Kirilmagan", 401)
    d = body(request)
    st = d.get("state")
    if not isinstance(st, dict):
        return err("state kerak")
    raw = json.dumps(st)
    if len(raw) > 400_000:
        return err("Holat juda katta", 413)
    p = request.user.profile
    p.state = st
    p.points = max(0, min(int(st.get("points") or 0), 10_000_000))
    if d.get("name"):
        p.name = str(d["name"])[:60]
    if d.get("claimed") and p.pending_points:
        p.pending_points = 0
    p.save()
    return JsonResponse({"ok": True, "pending": p.pending_points})


@require_GET
def board(request):
    top = Profile.objects.filter(points__gt=0).order_by("-points")[:20]
    me_id = request.user.profile.pk if request.user.is_authenticated and hasattr(request.user, "profile") else None
    return JsonResponse({"ok": True, "top": [{"n": p.name or "Foydalanuvchi", "p": p.points, "me": p.pk == me_id} for p in top]})


# ------------------------------------------------------------------ buyurtma, xabar, reklama

PHONE_RE = re.compile(r"^\+?998\d{9}$")


@require_POST
def order(request):
    d = body(request)
    items = d.get("items") or []
    name, phone, addr = str(d.get("name", "")).strip(), re.sub(r"[^\d+]", "", str(d.get("phone", ""))), str(d.get("address", "")).strip()
    kind = d.get("kind") if d.get("kind") in ("store", "food") else "store"
    if not items or not isinstance(items, list) or len(items) > 50:
        return err("Savat bo'sh")
    if len(name) < 2 or not PHONE_RE.match(phone) or len(addr) < 5:
        return err("Ism, telefon va manzilni to'g'ri kiriting")
    clean = []
    total = 0
    for it in items:
        try:
            n, q, pr = str(it["n"])[:120], int(it["q"]), int(it["p"])
        except (KeyError, TypeError, ValueError):
            return err("Mahsulot noto'g'ri")
        if not (0 < q <= 50 and 0 <= pr <= 100_000_000):
            return err("Miqdor noto'g'ri")
        clean.append({"n": n, "q": q, "p": pr})
        total += q * pr
    o = Order.objects.create(
        user=request.user if request.user.is_authenticated else None,
        kind=kind, items=clean, total=total, pay=str(d.get("pay", "Naqd"))[:20],
        name=name[:60], phone=phone[:20], address=addr[:200],
    )
    lines = "\n".join(f"• {esc(i['n'])} × {i['q']}" for i in clean)
    tg_send(
        f"🛒 <b>Yangi buyurtma #{o.number}</b> ({'Store' if kind == 'store' else 'Taom'})\n{lines}\n"
        f"💰 {total:,} so'm · {esc(o.pay)}\n👤 {esc(o.name)} · {esc(o.phone)}\n📍 {esc(o.address)}\n🌐 bili sayt".replace(",", " ")
    )
    return JsonResponse({"ok": True, "no": o.number})


@require_POST
def message(request):
    text = str(body(request).get("text", "")).strip()[:2000]
    if len(text) < 3:
        return err("Xabar bo'sh")
    Feedback.objects.create(user=request.user if request.user.is_authenticated else None, text=text)
    who = request.user.email if request.user.is_authenticated else "mehmon"
    tg_send(f"✉️ <b>Saytdan xabar</b> ({esc(who)})\n\n{esc(text)}")
    return JsonResponse({"ok": True})


@require_POST
def adreq(request):
    d = body(request)
    biz, phone = str(d.get("business", "")).strip(), str(d.get("phone", "")).strip()
    if len(biz) < 2 or len(re.sub(r"\D", "", phone)) < 9:
        return err("Biznes nomi va telefonni kiriting")
    a = AdRequest.objects.create(business=biz[:60], phone=phone[:20], what=str(d.get("what", ""))[:120], format=str(d.get("format", "Banner"))[:30])
    tg_send(f"📣 <b>Reklama so'rovi</b>\n{esc(a.business)} · {esc(a.phone)}\n{esc(a.what)} · {esc(a.format)}")
    return JsonResponse({"ok": True})


# ------------------------------------------------------------------ kundalik ma'lumotlar

CITIES = {
    "tsh": ("Toshkent", 41.311, 69.279), "sam": ("Samarqand", 39.655, 66.976), "bux": ("Buxoro", 39.767, 64.423),
    "and": ("Andijon", 40.783, 72.344), "far": ("Farg'ona", 40.389, 71.783), "nam": ("Namangan", 40.998, 71.672),
    "qar": ("Qarshi", 38.861, 65.789), "ter": ("Termiz", 37.224, 67.278), "jiz": ("Jizzax", 40.116, 67.842),
    "gul": ("Guliston", 40.490, 68.785), "nav": ("Navoiy", 40.084, 65.379), "urg": ("Urganch", 41.550, 60.631),
    "nuk": ("Nukus", 42.460, 59.603), "tvl": ("Nurafshon", 41.040, 69.360),
}
CITY_LIST = [[k, v[0]] for k, v in CITIES.items()]


def wx_text(code):
    table = [
        ((0,), "☀️", "Ochiq osmon"), ((1, 2), "⛅", "Qisman bulutli"), ((3,), "☁️", "Bulutli"), ((45, 48), "🌫", "Tuman"),
        (tuple(range(51, 58)), "🌦", "Mayda yomg'ir"), (tuple(range(61, 68)) + (80, 81, 82), "🌧", "Yomg'ir"),
        (tuple(range(71, 78)) + (85, 86), "❄️", "Qor"), ((95, 96, 99), "⛈", "Momaqaldiroq"),
    ]
    for codes, ic, tx in table:
        if code in codes:
            return ic, tx
    return "☁️", "Bulutli"


@require_GET
def weather(request):
    c = request.GET.get("c", "tsh")
    if c not in CITIES:
        c = "tsh"
    name, lat, lon = CITIES[c]

    def load():
        try:
            j = HTTP.get(
                "https://api.open-meteo.com/v1/forecast",
                params={
                    "latitude": lat, "longitude": lon, "timezone": "Asia/Tashkent", "forecast_days": 7,
                    "current": "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code",
                    "hourly": "temperature_2m,weather_code",
                    "daily": "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise",
                },
                timeout=TIMEOUT,
            ).json()
            cur = j["current"]
            ic, tx = wx_text(int(cur["weather_code"]))
            now = cur["time"][:13]
            hrs = j["hourly"]
            start = next((i for i, t in enumerate(hrs["time"]) if t[:13] >= now), 0)
            hours = [
                {"t": hrs["time"][i][11:16], "ic": wx_text(int(hrs["weather_code"][i]))[0], "v": hrs["temperature_2m"][i]}
                for i in range(start, min(start + 24, len(hrs["time"])), 2)
            ]
            dd = j["daily"]
            days = [
                {
                    "d": dd["time"][i], "ic": wx_text(int(dd["weather_code"][i]))[0], "tx": wx_text(int(dd["weather_code"][i]))[1],
                    "mn": dd["temperature_2m_min"][i], "mx": dd["temperature_2m_max"][i],
                    "pr": (dd.get("precipitation_probability_max") or [None] * 7)[i], "sr": dd["sunrise"][i][11:16],
                }
                for i in range(len(dd["time"]))
            ]
            return {
                "ok": True, "city": c, "name": name, "cities": CITY_LIST,
                "cur": {"ic": ic, "tx": tx, "t": cur["temperature_2m"], "f": cur["apparent_temperature"],
                        "h": cur["relative_humidity_2m"], "w": cur["wind_speed_10m"]},
                "hours": hours, "days": days,
            }
        except (requests.RequestException, KeyError, ValueError, TypeError) as e:
            log.warning("Ob-havo: %s", e)
            return None

    data = cached(f"wx:{c}", 600, load)
    return JsonResponse(data) if data else err("Ob-havo ma'lumoti olinmadi", 502)


FLAGS = {"USD": "🇺🇸", "EUR": "🇪🇺", "RUB": "🇷🇺", "GBP": "🇬🇧", "KZT": "🇰🇿", "CNY": "🇨🇳", "TRY": "🇹🇷", "KRW": "🇰🇷", "JPY": "🇯🇵", "AED": "🇦🇪", "CHF": "🇨🇭", "KGS": "🇰🇬", "TJS": "🇹🇯"}


@require_GET
def rates(request):
    def load():
        try:
            j = HTTP.get("https://cbu.uz/uz/arkhiv-kursov-valyut/json/", timeout=TIMEOUT).json()
            by = {x["Ccy"]: x for x in j}
            lst = []
            for c, f in FLAGS.items():
                if c in by:
                    nom = float(by[c].get("Nominal") or 1)
                    lst.append({"c": c, "f": f, "r": round(float(by[c]["Rate"]) / nom, 4), "d": round(float(by[c].get("Diff") or 0) / nom, 4)})
            return {"ok": True, "date": by.get("USD", {}).get("Date", ""), "list": lst}
        except (requests.RequestException, KeyError, ValueError, TypeError) as e:
            log.warning("Kurs: %s", e)
            return None

    data = cached("rates", 1800, load)
    return JsonResponse(data) if data else err("Kurs olinmadi", 502)


@require_GET
def prayer(request):
    c = request.GET.get("c", "tsh")
    if c not in CITIES:
        c = "tsh"
    name, lat, lon = CITIES[c]
    today = datetime.now().strftime("%d-%m-%Y")

    def load():
        try:
            j = HTTP.get(
                f"https://api.aladhan.com/v1/timings/{today}",
                params={"latitude": lat, "longitude": lon, "method": 3, "school": 1, "timezonestring": "Asia/Tashkent"},
                timeout=TIMEOUT,
            ).json()["data"]
            t = {k: j["timings"][k][:5] for k in ("Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha")}
            h = j["date"]["hijri"]
            return {"ok": True, "city": c, "name": name, "t": t, "hijri": f"{h['day']} {h['month']['en']} {h['year']}"}
        except (requests.RequestException, KeyError, ValueError, TypeError) as e:
            log.warning("Namoz: %s", e)
            return None

    data = cached(f"pr:{c}:{today}", 3600, load)
    return JsonResponse(data) if data else err("Namoz vaqti olinmadi", 502)


@require_GET
def news(request):
    def load():
        items = []
        try:
            r = HTTP.get(settings.NEWS_RSS, timeout=TIMEOUT)
            root = ET.fromstring(r.content)
            for it in root.iter("item"):
                t = (it.findtext("title") or "").strip()
                if t:
                    items.append({"t": t[:240], "l": (it.findtext("link") or "").strip()})
                if len(items) >= 20:
                    break
        except (requests.RequestException, ET.ParseError) as e:
            log.warning("RSS: %s", e)
        return items

    rss = cached("news:rss", 300, load) or []
    own = [{"t": n.text, "l": n.link, "own": True, "at": n.created.isoformat()} for n in News.objects.all()[:20]]
    return JsonResponse({"ok": True, "items": rss, "own": own})


@require_GET
def music(request):
    q = request.GET.get("q", "").strip()[:80]
    if not q:
        return JsonResponse({"ok": True, "list": []})

    def load():
        try:
            j = HTTP.get("https://api.deezer.com/search", params={"q": q, "limit": 15}, timeout=TIMEOUT).json()
            return [
                {"t": s["title"], "a": s["artist"]["name"], "al": s["album"]["title"], "img": s["album"].get("cover_medium", ""),
                 "p": s.get("preview", ""), "link": s.get("link", "")}
                for s in j.get("data", []) if s.get("preview")
            ]
        except (requests.RequestException, KeyError, ValueError, TypeError) as e:
            log.warning("Musiqa: %s", e)
            return None

    data = cached(f"mus:{q.lower()}", 3600, load)
    return JsonResponse({"ok": data is not None, "list": data or []})


# ------------------------------------------------------------------ admin (ilova ichidagi panel)


def _need_admin(request):
    return None if is_admin(request.user) else err("Faqat admin uchun", 403)


@require_GET
def admin_summary(request):
    if (e := _need_admin(request)):
        return e
    today = date.today()
    orders = [
        {"id": o.pk, "no": o.number, "kind": o.kind, "items": o.items, "total": o.total, "pay": o.pay, "name": o.name,
         "phone": o.phone, "address": o.address, "status": o.status, "at": o.created.isoformat()}
        for o in Order.objects.all()[:50]
    ]
    return JsonResponse({
        "ok": True,
        "stats": {
            "users": Profile.objects.count(),
            "today": Profile.objects.filter(user__date_joined__date=today).count(),
            "orders": Order.objects.count(),
            "ordersToday": Order.objects.filter(created__date=today).count(),
        },
        "orders": orders,
        "ads": [{"biz": a.business, "phone": a.phone, "what": a.what, "format": a.format, "at": a.created.isoformat()} for a in AdRequest.objects.all()[:50]],
        "messages": [{"text": f.text, "who": f.user.email if f.user else "mehmon", "at": f.created.isoformat()} for f in Feedback.objects.all()[:50]],
        "news": [{"id": n.pk, "text": n.text, "at": n.created.isoformat()} for n in News.objects.all()[:50]],
        "telegram": bool(settings.TELEGRAM_BOT_TOKEN),
    })


@require_POST
def admin_news(request):
    if (e := _need_admin(request)):
        return e
    d = body(request)
    text = str(d.get("text", "")).strip()[:400]
    if not text:
        return err("Matn bo'sh")
    n = News.objects.create(text=text, link=str(d.get("link", ""))[:200])
    return JsonResponse({"ok": True, "id": n.pk})


@require_http_methods(["DELETE"])
def admin_news_delete(request, pk):
    if (e := _need_admin(request)):
        return e
    get_object_or_404(News, pk=pk).delete()
    return JsonResponse({"ok": True})


@require_POST
def admin_order_status(request, pk):
    if (e := _need_admin(request)):
        return e
    st = body(request).get("status")
    if st not in dict(Order.STATUS):
        return err("Holat noto'g'ri")
    o = get_object_or_404(Order, pk=pk)
    o.status = st
    o.save(update_fields=["status"])
    return JsonResponse({"ok": True})
