# Dependency Blast Radius Simulator

## Overview

Dependency Blast Radius Simulator is a distributed systems visualization platform that helps engineering teams understand how service failures propagate across interconnected systems.

The platform allows users to model services, define dependencies, simulate failures, analyze blast radius, and visualize the system architecture through an interactive dependency graph.

---

## Features

### Service Management

* Create, update and delete services
* Assign owners and criticality levels
* Track service health

### Dependency Mapping

* Define dependencies between services
* Support one-to-many relationships
* Circular dependency detection

### Interactive Graph Visualization

* React Flow based graph
* Custom service nodes
* Dagre auto layout
* Dependency path exploration

### Failure Simulation

* Simulate one or multiple service failures
* Calculate blast radius
* Impact propagation using graph traversal

### Severity Scoring

* Evaluate impact severity
* Consider dependency depth and affected services

### Historical Simulations

* Store simulation history
* Review previous executions

### Dashboard

* System overview
* Simulation statistics
* Health metrics

### Real-Time Updates

* Socket.io integration
* Live graph updates

---

## Tech Stack

### Frontend

* Next.js
* TypeScript
* Tailwind CSS
* React Flow
* Zustand
* shadcn/ui

### Backend

* Node.js
* Express
* TypeScript

### Database

* PostgreSQL
* Prisma ORM

### Real-Time Communication

* Socket.io

---

## Installation

### Clone Repository

```bash
git clone <repo-url>
```

### Install Dependencies

Backend

```bash
pnpm install
```

Frontend

```bash
pnpm install
```

### Start Development Server

Backend

```bash
pnpm run dev
```

Frontend

```bash
pnpm run dev
```

---

## Environment Variables

Backend

```env
DATABASE_URL=

PORT=5000
```

Frontend

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## Algorithms Used

* DFS for impact propagation
* Circular dependency detection
* Dependency path traversal
* Severity scoring

---
