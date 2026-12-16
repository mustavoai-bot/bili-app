import json
from unittest import mock

from django.contrib.auth import get_user_model
from django.test import TestCase, override_settings

from .models import News, Order, Profile


class FakeResp:
    def __init__(self, data=None, content=b"", ok=True):
        self._d, self.content, self.ok = data, content, ok

    def json(self):
        return self._d


def make_user(email="a@gmail.com", admin=False):
    u = get_user_model().objects.create(username=email, email=email, is_staff=admin)
    Profile.objects.create(user=u, name="Ali")
    return u


class ApiTests(TestCase):
    def post(self, url, data):
        return self.client.post(url, json.dumps(data), content_type="application/json")

    def test_config_sets_csrf(self):
        r = self.client.get("/api/config")
        self.assertEqual(r.status_code, 200)
        self.assertIn("csrftoken", r.cookies)
        self.assertFalse(r.json()["loggedIn"])

    def test_state_requires_login_and_saves(self):
        self.assertEqual(self.post("/api/state", {"state": {}}).status_code, 401)
        u = make_user()
        self.client.force_login(u)
        r = self.post("/api/state", {"state": {"points": 120, "streak": 2}})
        self.assertTrue(r.json()["ok"])
        u.profile.refresh_from_db()
        self.assertEqual(u.profile.points, 120)
        self.assertEqual(self.client.get("/api/me").json()["state"]["streak"], 2)

    def test_board(self):
        u = make_user()
        u.profile.points = 50
        u.profile.save()
        self.assertEqual(self.client.get("/api/board").json()["top"][0]["p"], 50)

    @override_settings(TELEGRAM_BOT_TOKEN="1:x", TELEGRAM_ADMIN_IDS=["5108948598", "888080245"])
    def test_order_notifies_both_admins(self):
        with mock.patch("api.views.HTTP.post", return_value=FakeResp({"ok": True})) as p:
            r = self.post("/api/order", {"kind": "food", "items": [{"n": "Osh", "q": 2, "p": 35000}], "name": "Ali",
                                         "phone": "+998901234567", "address": "Parkent, Bog' ko'cha 5", "pay": "Naqd"})
        self.assertTrue(r.json()["ok"])
        self.assertEqual(Order.objects.get().total, 70000)
        chats = [c.kwargs["json"]["chat_id"] for c in p.call_args_list]
        self.assertEqual(chats, ["5108948598", "888080245"])

    def test_order_validation(self):
        r = self.post("/api/order", {"items": [{"n": "x", "q": 1, "p": 1}], "name": "A", "phone": "123", "address": ""})
        self.assertEqual(r.status_code, 400)

    def test_admin_only(self):
        self.assertEqual(self.client.get("/api/admin/summary").status_code, 403)
        self.client.force_login(make_user("boss@gmail.com"))
        with override_settings(ADMIN_EMAILS=["boss@gmail.com"]):
            r = self.client.get("/api/admin/summary")
            self.assertEqual(r.status_code, 200)
            self.assertTrue(self.post("/api/admin/news", {"text": "Yangi kino!"}).json()["ok"])
        self.assertEqual(News.objects.count(), 1)
        rss = b"<rss><channel><item><title>Sarlavha</title><link>https://kun.uz/1</link></item></channel></rss>"
        with mock.patch("api.views.HTTP.get", return_value=FakeResp(content=rss)):
            j = self.client.get("/api/news").json()
        self.assertEqual(j["own"][0]["t"], "Yangi kino!")
        self.assertEqual(j["items"][0]["t"], "Sarlavha")

    def test_weather_rates_prayer(self):
        wx = {"current": {"time": "2026-12-16T12:00", "temperature_2m": 3, "apparent_temperature": 1, "relative_humidity_2m": 70,
                          "wind_speed_10m": 9, "weather_code": 3},
              "hourly": {"time": [f"2026-12-16T{h:02d}:00" for h in range(24)], "temperature_2m": [2] * 24, "weather_code": [0] * 24},
              "daily": {"time": ["2026-12-16"], "weather_code": [3], "temperature_2m_max": [5], "temperature_2m_min": [-2],
                        "precipitation_probability_max": [10], "sunrise": ["2026-12-16T07:50"]}}
        cbu = [{"Ccy": "USD", "Rate": "12198.58", "Diff": "12.81", "Nominal": "1", "Date": "16.12.2026"}]
        pr = {"data": {"timings": {k: "06:00 (+05)" for k in ("Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha")},
                       "date": {"hijri": {"day": "25", "month": {"en": "Jumada II"}, "year": "1448"}}}}
        def fake_get(url, **kw):
            return FakeResp(wx if "open-meteo" in url else cbu if "cbu" in url else pr)
        with mock.patch("api.views.HTTP.get", side_effect=fake_get):
            w = self.client.get("/api/weather?c=sam").json()
            self.assertEqual((w["name"], w["cur"]["tx"]), ("Samarqand", "Bulutli"))
            self.assertEqual(self.client.get("/api/rates").json()["list"][0]["r"], 12198.58)
            self.assertEqual(self.client.get("/api/prayer").json()["t"]["Fajr"], "06:00")

    def test_google_login_with_referral(self):
        inviter = make_user("inv@gmail.com")
        info = {"email": "new@gmail.com", "email_verified": True, "given_name": "Vali", "picture": ""}
        with override_settings(GOOGLE_CLIENT_ID="cid"), mock.patch("google.oauth2.id_token.verify_oauth2_token", return_value=info):
            r = self.post("/api/auth/google", {"credential": "tok", "ref": inviter.profile.ref_code})
        self.assertEqual(r.json()["user"]["name"], "Vali")
        self.assertEqual(r.json()["pending"], 20)
        inviter.profile.refresh_from_db()
        self.assertEqual(inviter.profile.pending_points, 50)
        self.assertEqual(self.client.get("/api/me").status_code, 200)
