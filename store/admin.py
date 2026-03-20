from django.contrib import admin
from .models import Product

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'price', 'rarity', 'stock')
    list_filter = ('rarity', 'stock')
    search_fields = ('name', 'description')
