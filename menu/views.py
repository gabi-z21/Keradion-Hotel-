from django.shortcuts import render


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


