from rest_framework import viewsets
from rest_framework import permissions
from .models import Product
from .serializers import ProductSerializer

class ProductReadOnlyViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Provides list and retrieve endpoints for Product.
    """
    queryset = Product.objects.all().order_by('-id')
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]