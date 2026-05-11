# EventApp - CUZ Events

A React Native mobile application for Cavendish University Zambia events management.

## Project Structure

```
EventApp/                    # Container folder
├── shared/                 # Shared code between apps
│   ├── data/              # JSON database files
│   │   ├── users.json
│   │   ├── events.json
│   │   ├── clubs.json
│   │   ├── tickets.json
│   │   ├── saved_events.json
│   │   └── user_clubs.json
│   ├── types.ts           # TypeScript interfaces
│   └── database.ts       # Database operations
├── user-app/              # Student user application
│   ├── api.ts            # User API service
│   └── components/       # User app screens
└── admin-app/            # Admin application
    ├── api.ts            # Admin API service
    └── components/       # Admin app screens
```

## Shared Database (shared/)

The `shared/data/` folder contains all the data:
- **users.json** - All registered users (students & admins)
- **events.json** - All events (published & draft)
- **clubs.json** - All clubs (active & pending)
- **tickets.json** - User-purchased tickets
- **saved_events.json** - User-saved events
- **user_clubs.json** - User club memberships

## Running the Apps

### User App
```bash
cd EventApp
npx expo start
```

### Admin App
```bash
cd EventApp/admin-app
npx expo start
# or custom entry point
```

## API Usage

### User API
```typescript
import userApi from './user-app/api';

await userApi.init();
const events = userApi.getEvents();
const clubs = userApi.getClubs();
await userApi.joinClub(clubId);
await userApi.saveEvent(eventId);
```

### Admin API
```typescript
import adminApi from './admin-app/api';

await adminApi.init();
const events = adminApi.getEvents();
await adminApi.createEvent(eventData);
await adminApi.publishEvent(eventId);
await adminApi.approveClub(clubId);
```

## Data Schema

### Users
- id, name, email, password, role, avatar

### Events
- id, title, date, location, category, status

### Clubs
- id, name, category, members, status

## Tech Stack

- React Native (Expo)
- React Navigation
- TypeScript
- JSON-based shared database