"""URL configuration for the menu app.

Defines URL routes for the different food categories and the home page.
"""

from django.urls import path
from . import views

urlpatterns = [
    path('place-order/', views.place_order, name='place_order'),
    path('summary/', views.summary, name='summary'),
    path('save-specs/', views.save_specs, name='save_specs'),
    path('', views.home, name='home'),
    path('breakfast/', views.breakfast, name='breakfast'),
    path('lunch/', views.lunch, name='lunch'),
    path('dessert/', views.dessert, name='dessert'),
    path('dinner/', views.dinner, name='dinner'),
    path('traditional-food/', views.traditional_food, name='traditional_food'),
    path('drinks/', views.drinks, name='drinks'),
    path('drinks/hot_drinks/', views.hot_drinks, name='hot_drinks'),
    path('drinks/alcohol/', views.alcohol, name='alcohol'),
    path('drinks/soft_drinks/', views.soft_drinks, name='soft_drinks'),
    path('drinks/juice/', views.juice, name='juice'),
    path('traditional-food/korea/', views.korea, name='korean_food'),
    path('traditional-food/turkey/', views.turkey, name='turkish_food'),
    path('traditional-food/mexico/', views.mexico, name='mexican_food'),
    path('traditional-food/china/', views.china, name='chinese_food'),
    path('traditional-food/ethiopia/', views.ethiopia, name='ethiopian_food'),
    path('traditional-food/french/', views.french, name='france_food'),



]
