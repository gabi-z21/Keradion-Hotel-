from django.contrib import admin

# Register your models here.
from .models import Item, Inventory, Order, Specification

admin.site.register(Item)
admin.site.register(Inventory)
admin.site.register(Order)
admin.site.register(Specification)
