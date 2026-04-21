# Microservices Architecture with NestJS, Kafka, and Redis

This project is a hands-on learning implementation of a microservices architecture built with **NestJS**, **Apache Kafka**, and **Redis**. It is based on a event-driven system where independent services communicate asynchronously through Kafka and use Redis for caching and fast data access.

## 🚀 Overview

The system demonstrates how to design and build modern backend architectures using microservices principles. Each service is independently deployable and communicates via events instead of direct HTTP calls, improving scalability, resilience, and maintainability.

## 🧱 Architecture

The project is composed of multiple NestJS microservices, typically including:

- **API Gateway** – Entry point for client requests, handles REST APIs and publishes Kafka events.
- **Orders Service** – Processes order-related business logic and consumes Kafka events.
- **Payments Service** – Handles payment processing and reacts to order events.
- **Notifications Service** – Sends notifications based on system events.
- **Shared Infrastructure**
  - **Apache Kafka** – Event-driven communication between services.
  - **Redis** – Caching layer and fast in-memory data storage.

## ⚙️ Key Concepts Learned

- Microservices architecture with NestJS
- Event-driven communication using Kafka
- Message producers and consumers
- Redis caching strategies
- Service decoupling and scalability patterns
- Docker-based orchestration of distributed systems
- Health checks and observability basics

## 🧠 Purpose

This project is designed for learning how to build production-ready backend systems using modern distributed system patterns. It focuses on separation of concerns, asynchronous workflows, and scalable infrastructure design.

## 📦 Tech Stack

- NestJS
- Kafka (KafkaJS)
- Redis
- Docker & Docker Compose
- TypeScript

## 🎯 Outcome

By completing this project, you gain practical experience in designing and implementing a microservices ecosystem with event-driven communication and caching strategies commonly used in large-scale applications.
