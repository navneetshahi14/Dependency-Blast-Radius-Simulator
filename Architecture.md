# Architecture

## High Level Architecture

Frontend

↓ REST API

Backend

↓ Service Layer

Repository Layer

↓ Prisma ORM

PostgreSQL

Socket.io provides real-time communication between clients.

---

## Backend Architecture

Controller Layer

* Handles requests

Service Layer

* Business logic
* Simulation engine
* Graph algorithms

Repository Layer

* Database interaction

Database

* PostgreSQL

---

## Frontend Architecture

Pages

Components

State Management (Zustand)

API Services

Socket Provider

---

## Design Decisions

### PostgreSQL

Chosen because dependency graphs require strong relational modeling.

### Prisma

Provides type-safe queries and maintainable schema definitions.

### React Flow

Enables interactive graph visualization.

### Zustand

Simple and lightweight state management.

### Socket.io

Supports real-time updates.

### Dagre

Automatically generates graph layouts.

---

## Algorithms

### Blast Radius Calculation

DFS traversal is used to identify impacted services.

### Circular Dependency Detection

DFS with recursion stack.

### Dependency Path Explorer

Graph traversal between nodes.

### Severity Score

Calculated using:

* Blast radius size
* Dependency depth
* Criticality values
