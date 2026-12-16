import secrets

from django.conf import settings
from django.db import models


def _ref_code():
    return secrets.token_urlsafe(6).replace("-", "").replace("_", "")[:8]


class Profile(models.Model):
    """Har bir Google foydalanuvchisining ilovadagi holati."""

    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="profile")
    name = models.CharField("Ism", max_length=60, blank=True)
    picture = models.URLField("Rasm", blank=True)
    state = models.JSONField("Ilova holati", default=dict, blank=True)
    points = models.IntegerField("Ballar", default=0, db_index=True)
    pending_points = models.IntegerField("Berilishi kutilayotgan ballar", default=0)
    ref_code = models.CharField("Taklif kodi", max_length=12, unique=True, default=_ref_code)
    referred_by = models.ForeignKey("self", null=True, blank=True, on_delete=models.SET_NULL, related_name="referrals")
    updated = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Foydalanuvchi"
        verbose_name_plural = "Foydalanuvchilar"

    def __str__(self):
        return self.name or self.user.email


class Order(models.Model):
    STATUS = [("new", "Yangi"), ("cooking", "Tayyorlanmoqda"), ("way", "Yo'lda"), ("done", "Yetkazildi"), ("cancel", "Bekor qilindi")]
    user = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL)
    kind = models.CharField("Turi", max_length=10, choices=[("store", "Store"), ("food", "Taom")])
    items = models.JSONField("Mahsulotlar", default=list)
    total = models.PositiveIntegerField("Jami, so'm")
    pay = models.CharField("To'lov", max_length=20)
    name = models.CharField("Ism", max_length=60)
    phone = models.CharField("Telefon", max_length=20)
    address = models.CharField("Manzil", max_length=200)
    status = models.CharField("Holat", max_length=10, choices=STATUS, default="new")
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created"]
        verbose_name = "Buyurtma"
        verbose_name_plural = "Buyurtmalar"

    @property
    def number(self):
        return 1000 + self.pk

    def __str__(self):
        return f"#{self.number} · {self.name}"


class AdRequest(models.Model):
    business = models.CharField("Biznes", max_length=60)
    phone = models.CharField("Telefon", max_length=20)
    what = models.CharField("Nima reklama qilinadi", max_length=120, blank=True)
    format = models.CharField("Format", max_length=30)
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created"]
        verbose_name = "Reklama so'rovi"
        verbose_name_plural = "Reklama so'rovlari"


class News(models.Model):
    """Admin e'lonlari: hamma foydalanuvchiga ko'rinadi."""

    text = models.CharField("Matn", max_length=400)
    link = models.URLField("Havola", blank=True)
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created"]
        verbose_name = "E'lon"
        verbose_name_plural = "E'lonlar"

    def __str__(self):
        return self.text[:60]


class Feedback(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL)
    text = models.TextField("Xabar", max_length=2000)
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created"]
        verbose_name = "Adminga xabar"
        verbose_name_plural = "Adminga xabarlar"
