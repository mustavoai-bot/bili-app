from django.urls import path

from . import views

urlpatterns = [
    path("config", views.config),
    path("auth/google", views.auth_google),
    path("auth/logout", views.auth_logout),
    path("me", views.me),
    path("state", views.state),
    path("board", views.board),
    path("order", views.order),
    path("message", views.message),
    path("adreq", views.adreq),
    path("news", views.news),
    path("weather", views.weather),
    path("rates", views.rates),
    path("prayer", views.prayer),
    path("music", views.music),
    path("admin/summary", views.admin_summary),
    path("admin/news", views.admin_news),
    path("admin/news/<int:pk>", views.admin_news_delete),
    path("admin/order/<int:pk>", views.admin_order_status),
]
