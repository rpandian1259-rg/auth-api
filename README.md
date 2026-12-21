# Auth API

This project is a simple login and registration API.

It uses:

- Node.js and Express for the server
- MongoDB for storing users
- bcrypt for protecting passwords
- JWT for login tokens

## Start the project

### 1. Install packages

```bash
npm install
```

### 2. Create the `.env` file

Create a file named `.env` in the project root:

```env
MONGO_URI=mongodb://127.0.0.1:27017/auth-api
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=15m
PORT=5000
```

Make sure MongoDB is running.

### 3. Start the server

```bash
npm start
```

The server runs on:

```text
http://localhost:5000
```

For development:

```bash
npm run dev
```

## Register a user

Send a `POST` request to:

```text
/api/auth/register
```

Example body:

```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "password": "password123"
}
```

The password is hashed before it is saved.

## Login

Send a `POST` request to:

```text
/api/auth/login
```

Example body:

```json
{
  "email": "alex@example.com",
  "password": "password123"
}
```

Login returns an `accessToken`.

Use this token for protected routes:

```text
Authorization: Bearer <accessToken>
```

## Protected routes

| Method | URL | Required role |
|---|---|---|
| GET | `/api/user/profile` | user |
| GET | `/api/moderator/dashboard` | moderator |
| DELETE | `/api/admin/delete-user` | admin |

The request must include a valid token and the correct role.

## Important note about the admin route

The admin route currently checks whether the user is an admin and returns:

```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

The actual database deletion still needs to be added.

## Main files

```text
src/server.js                     Starts the server
src/config/db.js                  Connects to MongoDB
src/models/User.js                Defines the user data
src/controllers/authController.js Handles register and login
src/routes/authRoutes.js          Register and login URLs
src/routes/userRoutes.js          User URLs
src/routes/moderatorRoutes.js     Moderator URLs
src/routes/adminRoutes.js         Admin URLs
src/middleware/authenticate.js    Checks the login token
src/middleware/checkRole.js       Checks the user's role
```

## Current status

- Register and login routes are available.
- Passwords are hashed.
- JWT authentication is available.
- User, moderator, and admin role checks are available.
- Automated tests have not been added yet.
