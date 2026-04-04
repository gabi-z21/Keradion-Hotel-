# Keradion Hotel Project



##overview

a full-stack project which uses Django for backend and HTML/CSS/JS for frontend. 

It is an application that allows users to:
- Order food items  
- Add custom specifications to their orders  
- Track their order history

Also includes an AI component that check the availability of specifications.
## Features

##Frontend

-Responsive UI with different Menu categories and sub categories
-Specification input for orders


##Backend
Django models: Item, Inventory,Order
-user-based order tracking
-Json- based specifications
-Timestamped orders

##AI 
-checking availability of specifications
-calculating total price with vat and after specification


##Branches
`frontend`: UI, templates, static files
`backend`: models, views, database logic


#Tech Stack

-Django
-SQLite
-HTML, CSS, JS

## How to Run

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver


Then open your browser and visit:

**http://127.0.0.1:8000**


