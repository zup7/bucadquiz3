from django.contrib import admin
from .models import User, UserService


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['id', 'first_name', 'last_name', 'email']
    list_filter = ['email']
    search_fields = ['first_name', 'last_name', 'email']
    ordering = ['-id']


@admin.register(UserService)
class UserServiceAdmin(admin.ModelAdmin):
    list_display = ['id', 'service_name', 'price', 'rating', 'name_of_the_expert']
    list_filter = ['rating', 'price']
    search_fields = ['service_name', 'name_of_the_expert', 'description']
    ordering = ['-id']
    fieldsets = (
        ('Service Information', {
            'fields': ('service_name', 'description', 'name_of_the_expert')
        }),
        ('Service Details', {
            'fields': ('duration_of_service', 'price', 'rating')
        }),
        ('Media', {
            'fields': ('sample_image',)
        }),
    )
