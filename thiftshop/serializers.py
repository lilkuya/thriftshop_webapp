from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):
    rarity_display = serializers.CharField(source='get_rarity_display', read_only=True)

    class Meta:
        model = Product
        fields = ['id', 'name', 'price', 'image', 'description', 'rarity', 'rarity_display', 'stock', 'year']