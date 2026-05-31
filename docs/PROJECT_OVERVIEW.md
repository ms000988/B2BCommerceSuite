Project Overview
🎯 Project Name
Enterprise Commerce Platform (B2B/B2C)

📝 Project Summary (Non‑Technical – Customer View)
This platform is designed to help businesses sell products online efficiently.
It supports both B2C stores (selling directly to customers) and B2B companies (selling to other businesses with special pricing, approvals, and company accounts).

The system provides:

A modern online store experience

A full admin dashboard to manage products, users, and orders

Company accounts with multiple users (B2B mode)

Secure login and role‑based access

Order workflows and approvals

A clean, fast, and intuitive interface

The platform is built to scale, easy to customize, and ready for real‑world use.

🧩 Core Features
B2C Mode
Product catalog

Shopping cart

Checkout

Customer accounts

Order history

B2B Mode
Company accounts

Company users

Special pricing

Approval workflows

Multi‑tenant separation

Admin Dashboard
Manage products

Manage users & roles

Manage companies

View orders

Reporting

🏗 Architecture Overview
Clean Architecture (Domain → Application → Infrastructure → API)

React + TypeScript frontend

SQL Server database

JWT Authentication

Docker support

Azure‑ready deployment

📁 Folder Structure
Code
/src
  /Domain
  /Application
  /Infrastructure
  /WebApi

/frontend
  /src
  /public

/docs
/docker
/tests
🔌 API Endpoints
Authentication
POST /auth/register

POST /auth/login

POST /auth/refresh

POST /auth/logout

Products
GET /products

GET /products/{id}

POST /products

PUT /products/{id}

DELETE /products/{id}

Orders
GET /orders

GET /orders/{id}

POST /orders

PUT /orders/{id}

DELETE /orders/{id}

POST /orders/{id}/approve

POST /orders/{id}/reject

Companies (B2B)
GET /companies

POST /companies

GET /companies/{id}/users

POST /companies/{id}/users

Cart
GET /cart

POST /cart/items

PUT /cart/items/{id}

DELETE /cart/items/{id}

POST /cart/checkout

📚 Documentation
ERD

API Reference

User Stories

Deployment Guide

Architecture Diagram
🔚 End of Project Overview