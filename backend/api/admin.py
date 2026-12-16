from django.contrib import admin

from .models import AdRequest, Feedback, News, Order, Profile


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("number", "kind", "name", "phone", "total", "pay", "status", "created")
    list_filter = ("status", "kind", "pay")
    list_editable = ("status",)
    search_fields = ("name", "phone", "address")


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "points", "updated")
    search_fields = ("name", "user__email")
    readonly_fields = ("state",)

    @admin.display(description="Email")
    def email(self, obj):
        return obj.user.email


admin.site.register(News)
admin.site.register(AdRequest, list_display=("business", "phone", "format", "created"))
admin.site.register(Feedback, list_display=("text", "user", "created"))
