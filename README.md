# TAC Airsoft E-Commerce Platform

An e-commerce web application developed for TAC Arms, a tactical equipment retailer based in Pretoria. The platform provides customers with an online shop where they can browse products, manage shopping carts, place orders and contact the store owner through WhatsApp to arrange payment.

The application uses a React frontend, a Django REST Framework backend and PostgreSQL for data storage.

## Live application

- **Frontend:** https://tactical-ecomerce.vercel.app
- **Backend API:** https://tccairsoft.duckdns.org

The frontend is hosted on Vercel, while the backend runs on an AWS EC2 Linux instance.

## Features

### Customer features
- Browse featured products and product categories.
- View individual product details.
- Search for products.
- Register and log in to customer accounts.
- JWT-based authentication.
- Reset forgotten passwords.
- Add products to a shopping cart.
- Update product quantities and remove cart items.
- Place orders through checkout.
- View previous orders and individual order details.
- Retrieve payment instructions.

### Order and payment features
- Support for EFT, cash on delivery and WhatsApp-based payment arrangements.
- WhatsApp integration that prepares a message containing order information for the store owner.
- Customers can use the message to communicate with the owner and arrange payment.
- Order and payment status management.

**Note:** WhatsApp is used to communicate with the store owner about an order and payment. 

## Technologies

| Component | Technology |
|---|---|
| Frontend | React 19 |
| Frontend tooling | Vite |
| Routing | React Router |
| Backend | Python, Django |
| API | Django REST Framework |
| Authentication | Simple JWT |
| Database | PostgreSQL |
| Image handling | Pillow |
| Version control | Git and GitHub |
| Frontend hosting | Vercel |
| Backend hosting | AWS EC2 |
| Web server | Nginx |
| Application server | Gunicorn |
| HTTPS | Let's Encrypt |

## Project structure

```text
Tactical-ecomerce/
│
├── ecommerce_backend/
│   ├── accounts/
│   ├── products/
│   ├── categories/
│   ├── carts/
│   ├── orders/
│   ├── ecommerce_backend/
│   ├── media/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── LICENSE
└── README.md
```

## Backend API

The Django backend exposes REST API endpoints for the application's main features.

| Endpoint | Purpose |
|---|---|
| `/api/accounts/register/` | Register a customer |
| `/api/accounts/login/` | Authenticate a customer |
| `/api/accounts/refresh/` | Refresh an access token |
| `/api/accounts/me/` | Retrieve the authenticated user's details |
| `/api/accounts/password-reset/` | Request a password reset |
| `/api/accounts/password-reset/confirm/` | Confirm a password reset |
| `/api/products/featured/` | Retrieve featured products |
| `/api/products/search/` | Search for products |
| `/api/products/<id>/` | Retrieve product details |
| `/api/categories/` | Retrieve product categories |
| `/api/categories/<id>/` | Retrieve category details |
| `/api/categories/<id>/products/` | Retrieve products in a category |
| `/api/carts/` | Retrieve the shopping cart |
| `/api/carts/items/` | Add an item to the cart |
| `/api/carts/items/<id>/` | Update a cart item's quantity |
| `/api/carts/items/<id>/remove/` | Remove a cart item |
| `/api/carts/checkout/` | Process cart checkout |
| `/api/orders/` | Retrieve customer orders |
| `/api/orders/checkout/` | Create an order |
| `/api/orders/payment-methods/` | Retrieve available payment methods |
| `/api/orders/<id>/` | Retrieve order details |
| `/api/orders/<id>/payment-instructions/` | Retrieve payment instructions |

The Django administration interface is available at `/admin/`.

## Local installation and setup

### Requirements

- Python
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Ko5quer/Tactical-ecomerce-.git
cd Tactical-ecomerce-
```

### 2. Set up the backend

Navigate to the backend directory:

```bash
cd ecommerce_backend
```

Create and activate a Python virtual environment:

```bash
python -m venv .venv
source .venv/bin/activate
```

Install the Python dependencies:

```bash
pip install -r requirements.txt
```

Configure the PostgreSQL database connection in the Django settings or environment configuration. Use your own database name, username and password.

Apply database migrations:

```bash
python manage.py migrate
```

Create a Django administrator account:

```bash
python manage.py createsuperuser
```

Start the backend development server:

```bash
python manage.py runserver
```

The backend will be available at:

```text
http://127.0.0.1:8000/
```

### 3. Set up the frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Configure the frontend API address to point to your local Django backend.

Start the development server:

```bash
npm run dev
```

Vite will provide a local address where the frontend can be accessed.

## Deployment architecture

The application is deployed using separate hosting environments for the frontend and backend.

| Component | Hosting |
|---|---|
| React frontend | Vercel |
| Django REST API | AWS EC2 |
| Database | PostgreSQL |
| Reverse proxy | Nginx |
| Application server | Gunicorn |
| HTTPS | Let's Encrypt |

The frontend communicates with the backend through the deployed API address:

`https://tccairsoft.duckdns.org`

Nginx receives incoming requests and forwards API requests to the Django application running through Gunicorn on the EC2 instance.

## Security and configuration

The application uses JWT authentication to protect authenticated API operations.

Sensitive configuration values should be stored in environment variables and must not be committed to the repository.

Do not commit:
- `.env` files.
- Django secret keys.
- Database passwords.
- WhatsApp contact configuration containing private information.
- Access tokens or refresh tokens.

## Future improvements

- Further improve the customer checkout experience.
- Expand order management functionality.
- Improve customer and store-owner notifications.
- Add further administrative and reporting functionality.

