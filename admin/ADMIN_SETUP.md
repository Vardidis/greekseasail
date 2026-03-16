# Admin Panel Setup

## Initial Setup

### 1. Copy Logo
Copy the logo from the main app to the admin public folder:
```bash
cp app/public/gsslogo_simple.png admin/public/
```

### 2. Seed Initial Superuser
Before logging in for the first time, you need to seed the initial superuser:

```bash
curl -X POST http://localhost:3001/api/admin/seed
```

Or visit: `http://localhost:3001/api/admin/seed` in your browser.

This will create the superuser:
- **Email**: `admin@gss.com`
- **Password**: `123456789`

### 3. Login
Navigate to `http://localhost:3001/login` and use the credentials above.

## Features

### Authentication System
- **Protected Routes**: All admin routes require authentication
- **JWT Tokens**: Secure token-based authentication
- **Session Persistence**: User stays logged in after browser closure
- **Auto-redirect**: Unauthenticated users are redirected to login

### Database
- **SuperUsers Collection**: Separate collection for admin users
- **Bcrypt Hashing**: Passwords are securely hashed with bcrypt (salt rounds: 12)
- **Role-based Access**: Support for `superadmin` and `admin` roles

### UI/UX
- **Minimal Design**: Clean, modern interface with Poppins font
- **Gradient Styling**: Beautiful blue gradients matching main app
- **Responsive**: Works on all screen sizes
- **Top Menu**: Fixed menu with user info and logout

## API Endpoints

### Authentication
- `POST /api/admin/auth/login` - Login with email and password
- `GET /api/admin/auth/me` - Get current authenticated user
- `POST /api/admin/seed` - Seed initial superuser (idempotent)

### Request Examples

#### Login
```bash
curl -X POST http://localhost:3001/api/admin/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gss.com","password":"123456789"}'
```

Response:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "email": "admin@gss.com",
    "name": "Admin GSS",
    "role": "superadmin"
  }
}
```

#### Get Current User
```bash
curl http://localhost:3001/api/admin/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Security Features

1. **Password Hashing**: All passwords are hashed with bcrypt
2. **JWT Tokens**: Secure, signed tokens with 7-day expiration
3. **Token Type Check**: Prevents regular users from accessing admin panel
4. **Active Status**: Accounts can be deactivated without deletion
5. **Protected Routes**: Client-side and API-level protection

## File Structure

```
admin/
├── src/
│   ├── app/
│   │   ├── login/
│   │   │   └── page.js          # Login page
│   │   ├── page.js               # Admin dashboard
│   │   └── layout.js             # Root layout
│   ├── components/
│   │   ├── BaseLayout.js         # Main layout with auth
│   │   ├── TopMenu.js            # Navigation menu
│   │   └── ProtectedRoute.js    # Route protection HOC
│   └── hooks/
│       └── useAuth.js            # Auth context and hook
└── models/
    └── SuperUser.js              # SuperUser model
```

## Future Enhancements

- [ ] Password reset functionality
- [ ] Two-factor authentication
- [ ] Activity logging
- [ ] User management (CRUD for superusers)
- [ ] Role-based permissions
- [ ] Session management (view/revoke active sessions)

