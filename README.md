# Toys E-commerce Platform

A full-stack e-commerce platform for toys with educational benefits tracking, quiz features, and reward points system.

## Project Structure

```
toys-ecommerce/
├── frontend/         # React frontend application
└── backend/         # Spring Boot backend application
```

## Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Update application.properties:
- Configure your PostgreSQL database credentials
- Set up your email configuration
- Update JWT secret key

3. Create a PostgreSQL database named 'toys_ecommerce'

4. Build and run the application:
```bash
mvn clean install
mvn spring-boot:run
```

The backend API will be available at `http://localhost:8080`

## Features

1. 🛍️ E-commerce Core Functionality
- Product catalog with advanced filtering
- Shopping cart and checkout
- Payment integration with Razorpay
- Product reviews and ratings

2. 🧑‍💼 Customer Account System
- User authentication and profile management
- Order history tracking
- Reward points system

3. 📦 Order Management
- Order tracking
- Return/replacement management
- Shipping integration with Shiprocket

4. 🏆 Loyalty & Reward System
- Points for purchases and activities
- Quiz participation rewards
- Point redemption system

5. 🧠 Quiz Feature
- Interactive educational quizzes
- Age-appropriate categories
- Points rewards for completion

6. ✍️ Blog / Learning Hub
- Educational content
- Parenting tips
- SEO-optimized articles

## Tech Stack

- Frontend:
  - React + TypeScript
  - Redux Toolkit
  - Material-UI
  - React Query
  - Formik + Yup
  - Axios

- Backend:
  - Java Spring Boot
  - Spring Security + JWT
  - Spring Data JPA
  - PostgreSQL
  - Lombok
  - Spring Mail

## Development

To start development:

1. Set up the development environment:
   - Install Node.js and npm
   - Install Java 21
   - Install PostgreSQL
   - Install Maven

2. Follow the setup instructions for both frontend and backend

3. Make sure both applications are running:
   - Frontend on port 5173
   - Backend on port 8080
