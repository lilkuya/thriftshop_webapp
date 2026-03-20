from django.db import models
from django.conf import settings
from django.utils import timezone

class Product(models.Model):
    RARE_FIND = 'rare_find'
    VINTAGE_GEM = 'vintage_gem'
    SUSTAINABLE_PICK = 'sustainable_pick'
    LAST_ONE = 'last_one'

    RARITY_CHOICES = [
        (RARE_FIND, 'Rare Find'),
        (VINTAGE_GEM, 'Vintage Gem'),
        (SUSTAINABLE_PICK, 'Sustainable Pick'),
        (LAST_ONE, 'Last 1 in Stock'),
    ]

    name = models.CharField(max_length=255)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.URLField(blank=True)
    description = models.TextField(blank=True)
    rarity = models.CharField(max_length=32, choices=RARITY_CHOICES, default=RARE_FIND)
    stock = models.IntegerField(default=0)
    year = models.IntegerField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if self.stock == 1:
            self.rarity = self.LAST_ONE
        else:
            vintage_age = getattr(settings, 'THRIFT_VINTAGE_AGE', 30)
            current_year = timezone.now().year
            if self.year:
                if (current_year - self.year) >= vintage_age:
                    self.rarity = self.VINTAGE_GEM
            else:
                if self.created_at and (timezone.now() - self.created_at).days >= vintage_age * 365:
                    self.rarity = self.VINTAGE_GEM
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name
