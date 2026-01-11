# Anom TV - Frontend

Video streaming platform frontend built with React and TailwindCSS.

## Features

- 🎥 Video player with quality selection
- 🔐 User authentication (login, register)
- 📤 Video upload with progress tracking
- 💬 Comment system with nested replies
- ❤️ Like/dislike functionality
- 📋 Playlist management
- 🔍 Advanced search with filters
- 🎯 Trending videos
- 👤 User profiles and channels
- 📊 Watch history tracking
- 🔔 Subscriptions
- 📱 Fully responsive design

## Prerequisites

- Node.js 16.0 or higher
- npm or yarn
- Backend API running on http://localhost:8080

## Installation

1. Navigate to frontend directory:
    cd frontend

2. Install dependencies:
    npm install

3. Create `.env` file:
    cp .env.example .env

4. Update `.env` with your configuration:
    VITE_API_URL=http://localhost:8080/api
    VITE_APP_NAME=Anom TV
    VITE_MAX_FILE_SIZE=524288000

## Running the Application

### Development Mode
    npm run dev

The application will start at `http://localhost:3000`

### Production Build
    npm run build

Build files will be in the `dist` directory.

### Preview Build
    npm run preview

## Project Structure

    frontend/
    ├── src/
    │   ├── components/       # Reusable components
    │   ├── pages/           # Page components
    │   ├── store/           # Zustand state management
    │   ├── services/        # API services
    │   ├── App.jsx          # Main app component
    │   ├── main.jsx         # Entry point
    │   └── index.css        # Global styles
    ├── public/              # Static assets
    ├── index.html           # HTML template
    ├── vite.config.js       # Vite configuration
    ├── tailwind.config.js   # Tailwind CSS configuration
    ├── postcss.config.js    # PostCSS configuration
    └── package.json         # Dependencies

## Key Technologies

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Zustand**: State management
- **TailwindCSS**: Utility-first CSS
- **React Player**: Video player component
- **Lucide React**: Icon library
- **React Hot Toast**: Notifications
- **Recharts**: Charts and graphs

## API Integration

The frontend communicates with the backend API at `http://localhost:8080/api`. All requests automatically include the JWT token from localStorage.

### Authentication Flow

1. User submits login/register form
2. API returns JWT token and user data
3. Token stored in localStorage
4. Token included in all subsequent requests
5. On 401 error, user redirected to login

### API Endpoints Used

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/me` - Get current user
- `GET /videos` - List videos
- `POST /videos/upload` - Upload video
- `GET /videos/{id}` - Get video details
- `POST /comments` - Add comment
- `GET /playlists` - Get playlists
- `POST /playlists` - Create playlist

## Styling

The application uses TailwindCSS for styling with custom color scheme:

- Primary: Purple/Pink gradient (#667eea to #764ba2)
- Background: Dark gray (#0a0a0a)
- Text: White and gray tones

## State Management

Zustand is used for global state management:

- `authStore`: Authentication and user data
- `videoStore`: Videos, comments, playlists

## Error Handling

- API errors displayed via toast notifications
- 401 errors redirect to login
- Form validation before submission
- File size validation for uploads

## Troubleshooting

### Port already in use
    npm run dev -- --port 3001

### Clear node_modules and reinstall
    rm -rf node_modules
    npm install

### Clear cache and rebuild
    rm -rf dist
    npm run build

### API connection issues
Ensure backend is running on http://localhost:8080 and `VITE_API_URL` is correctly set in `.env`

## Deployment

### Build for production
    npm run build

### Deploy to Vercel
    npm install -g vercel
    vercel

### Deploy to Netlify
    npm install -g netlify-cli
    netlify deploy --prod --dir=dist

### Docker deployment
    docker build -t anom-tv-frontend .
    docker run -p 3000:80 anom-tv-frontend

## Performance Optimizations

- Code splitting with React Router
- Lazy loading for images
- Infinite scroll for videos
- Memoization for components
- Optimized bundle size
- CSS-in-JS with Tailwind

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
