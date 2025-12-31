# City CRUD API

A basic Express.js REST API for managing a `City` resource using in-memory storage.

## Features
- Full CRUD functionality (Create, Read, Update, Delete)
- In-memory data store (no database required)
- JSON parsing middleware
- Automated verification script

## Prerequisites
- Node.js (v14 or later recommended)
- npm

## Installation

1. Clone or download the project.
2. Initialize and install dependencies:
   ```bash
   npm install
   ```

## Getting Started

### Start the Server
To start the API server on `http://localhost:3000`:
```bash
node index.js
```

### Run Tests
To run the automated verification script:
```bash
node test-api.js
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cities` | Get all cities |
| GET | `/cities/:id` | Get a specific city by ID |
| POST | `/cities` | Create a new city |
| PUT | `/cities/:id` | Update an existing city |
| DELETE | `/cities/:id` | Delete a city by ID |


