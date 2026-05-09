# Book Pipeline Lifecycle

## Description

NestJS project demonstrating request lifecycle using:

* Middleware
* Guard
* Pipe
* Interceptor
* Exception Filter

---

## Run Project

```bash
npm install
npm run start:dev
```

---

## API Endpoint

```text
GET /api/v1/books/:id
```

---

## Pipeline Layers

| Pipeline Layer | File                                                      | Scope  |
| -------------- | --------------------------------------------------------- | ------ |
| Middleware     | src/common/middlewares/request-id.middleware.ts           | global |
| Guard          | src/common/guards/api-key.guard.ts                        | global |
| Pipe           | src/common/pipes/parse-positive-int.pipe.ts               | method |
| Interceptor    | src/common/interceptors/response-transform.interceptor.ts | global |
| Filter         | src/common/filters/all-exceptions.filter.ts               | global |

---

## Pipeline Flow

```mermaid
graph LR
A[Middleware]
--> B[Guard]
--> C[Pipe]
--> D[Controller]
--> E[Interceptor]
--> F[Response]

B --> G[Filter]
C --> G
D --> G
```

---

## Happy Path

### Request

```http
GET /api/v1/books/5
```

### Header

```http
x-api-key: dev-key-123
```

### Response

```json
{
    "data": {
        "id": 5,
        "title": "Book 5"
    },
    "meta": {
        "requestId": "39a38685-8466-4657-a20e-b06b8bca9ccb",
        "timestamp": "2026-05-09T17:51:16.648Z"
    }
}
```

### Response Header

```http
x-request-id:39a38685-8466-4657-a20e-b06b8bca9ccb
```

### Terminal Log

```text
[MIDDLEWARE] x-request-id=39a38685-8466-4657-a20e-b06b8bca9ccb
[GUARD] apiKey ok   dev-key-123
[PIPE] id=5
[CONTROLLER] findOne
[INTERCEPTOR] wrapped
[MIDDLEWARE] durationMs=21
```

---

## Invalid ID

### Request

```http
GET /api/v1/books/abc
```

### Header

```http
x-api-key: dev-key-123
```

### Response

```json
{
    "code": "INVALID_ID",
    "message": "ID must be a positive integer,got \"abc\""
}
```

### Terminal Log

```text
[MIDDLEWARE] x-request-id=99316751-2bca-4124-8173-23213d247537
[GUARD] apiKey ok   dev-key-123
[FILTER] status=400
[MIDDLEWARE] durationMs=42
```

---

## Missing API Key

### Request

```http
GET /api/v1/books/5
```

### Response

```json
{
    "code": "UNAUTHORIZED",
    "message": "Missing or invalid x-api-key"
}
```

### Terminal Log

```text
[MIDDLEWARE] x-request-id=cbf80aa6-bc4d-408d-b935-5ceece109c62
[FILTER] status=401
[MIDDLEWARE] durationMs=53
```

---

## Smoke Test Commands

```bash
curl -H "x-api-key: dev-key-123" \
http://localhost:3000/api/v1/books/5

curl -H "x-api-key: dev-key-123" \
http://localhost:3000/api/v1/books/abc

curl http://localhost:3000/api/v1/books/5
```
