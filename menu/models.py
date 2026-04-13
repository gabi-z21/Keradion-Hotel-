from datetime import timezone

from django.db import models
from django.contrib.auth.models import User 


# Create your models here.

class Specification(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    item_name = models.CharField(max_length=200)
    data = models.JSONField()
    status = models.CharField(max_length=20, choices=[
        ("active", "Active"),
        ("ordered", "Ordered"),
        ("expired", "Expired")
    ], default="active")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.item_name} - {self.user.username} - {self.status}"
    

class Item(models.Model):
    name = models.CharField(max_length=255)
    price = models.FloatField(default=0.0) # Add this line!
    ingredients = models.TextField(blank=True, null=True)
    
    def __str__(self):
        return self.name
    

class Inventory(models.Model):
    item = models.ForeignKey(Item, on_delete=models.CASCADE)
    specification = models.CharField(max_length=200)
    ingredients = models.TextField(blank = True, null = True)
    price = models.FloatField(default=0)

    def __str__(self):
        return f"{self.item.name} - {self.specification}"
    

class Order(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    item = models.ForeignKey(Item, on_delete=models.CASCADE)

    specifications = models.JSONField()

    price = models.FloatField(default=0)
    vat = models.FloatField(default=0)
    total = models.FloatField(default=0)


    timestamp = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):

        self.vat = round(self.price * 0.15, 2)

        self.total = round(self.price + self.vat, 2)
    
        super().save(*args, **kwargs)


    def is_expired(self):
        return self.timestamp < timezone.now() - timezone.timedelta(days=30)


    def __str__(self):
        return f"{self.user.username} - {self.item.name} - {self.timestamp}"

                                     