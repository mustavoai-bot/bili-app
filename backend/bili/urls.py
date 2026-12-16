from django.contrib import admin
from django.urls import include, path, re_path

from api.views import spa

admin.site.site_header = "bili — boshqaruv paneli"
admin.site.site_title = "bili admin"

urlpatterns = [
    path("django-admin/", admin.site.urls),
    path("api/", include("api.urls")),
    # Qolgan hamma manzil React ilovasini ochadi
    re_path(r"^(?!api/|django-admin/|static/).*$", spa),
]
