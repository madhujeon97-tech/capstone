# Quick API test sequence (Postman)

Set `baseUrl` to `http://localhost:5000`.

1. **Health:** `GET {{baseUrl}}/api/health`.
2. **Register:** `POST {{baseUrl}}/api/auth/register`, JSON body `{ "name": "Demo User", "email": "demo@example.com", "password": "demo123" }`. Copy `token` from response.
3. **Login:** `POST {{baseUrl}}/api/auth/login` with the same email/password.
4. **Current user:** `GET {{baseUrl}}/api/auth/me`, header `Authorization: Bearer <token>`.
5. **Create medicine:** `POST {{baseUrl}}/api/medicines`, same auth header, JSON body `{ "medicineName": "Vitamin tablet", "dosage": "1 tablet", "date": "2026-12-17", "time": "09:00", "notes": "After food" }`.
6. **List:** `GET {{baseUrl}}/api/medicines`.
7. **Update:** `PUT {{baseUrl}}/api/medicines/<medicine-id>` with the same fields.
8. **Mark taken:** `PATCH {{baseUrl}}/api/medicines/<medicine-id>/taken`.
9. **Delete:** `DELETE {{baseUrl}}/api/medicines/<medicine-id>`.

Also test a medicine ID belonging to another account: the API should not return or modify that user's record.
