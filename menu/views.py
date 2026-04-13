from datetime import timedelta, timedelta, timezone
import json
from django.contrib.auth.decorators import login_required
from django.shortcuts import render
from django.http import JsonResponse
from .models import Specification, Order, Item


@login_required
def save_specs(request):
    if request.method == "POST":
        body = json.loads(request.body)

        instruction_list = body.get("specs", [])

        Specification.objects.update_or_create(
            user=request.user,
            item_name=body["item_name"],
            defaults={
                "data": {
                    "ingredients": body["item_ingredients"],
                    "price": body["item_price"],
                    "specs": instruction_list
                }
            }
        )
        return JsonResponse({"message": "Saved successfully"})


def home(request):
    return render(request, 'menu/index.html')


def breakfast(request):
    return render(request, 'menu/breakfast.html')


def lunch(request):
    return render(request, 'menu/lunch.html')


def dessert(request):
    return render(request, 'menu/dessert.html')


def dinner(request):
    return render(request, 'menu/dinner.html')


def traditional_food(request):
    return render(request, 'menu/traditional-food.html')


def drinks(request):
    return render(request, 'menu/drinks.html')


def hot_drinks(request):
    return render(request, 'menu/hot_drinks.html')


def soft_drinks(request):
    return render(request, 'menu/soft_drinks.html')


def alcohol(request):
    return render(request, 'menu/alcohol.html')


def juice(request):
    return render(request, 'menu/juice.html')


def korea(request):
    return render(request, 'menu/korea.html')


def turkey(request):
    return render(request, 'menu/turkey.html')


def ethiopia(request):
    return render(request, 'menu/ethiopia.html')


def mexico(request):
    return render(request, 'menu/mexico.html')


def china(request):
    return render(request, 'menu/china.html')


def french(request):
    return render(request, 'menu/french.html')


def summary(request):
    return render(request, 'menu/summary.html')


@login_required
def order_history(request):
    one_month_ago = timezone.now() - timedelta(days=30)
    # This only gets orders from the last 30 days
    recent_orders = Order.objects.filter(
        user=request.user, 
        timestamp__gte=one_month_ago
    ).order_by('-timestamp')
    
    return render(request, 'history.html', {'orders': recent_orders})


@login_required
def place_order(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            item_id = data.get("item_id")


            if not item_id:
                return JsonResponse({"error": "Item ID is required"}, status=400)


            try:
                item = Item.objects.get(id=int(item_id))
            except (Item.DoesNotExist, ValueError):
                return JsonResponse({"error": f"Item with ID {item_id} not found"}, status=404)

           
            order = Order.objects.create(
                user=request.user,
                item=item,
                specifications=data.get("specs", []),

                price=item.price
            )
            
            print(f"ORDER SAVED SUCCESSFULLY! ID: {order.id}")
            return JsonResponse({"message": "Order placed successfully", "order_id": order.id})

        except Exception as e:
            print("Error placing order:", str(e))
            return JsonResponse({"error": str(e)}, status=500)
        

        # To delete everything older than 30 days
def cleanup_old_data():
    expiry_limit = timezone.now() - timedelta(days=30)
    Specification.objects.filter(status="expired", timestamp__lt=expiry_limit).delete()