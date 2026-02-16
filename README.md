# Sports Arena Hub

A professional sports tournament management system supporting Cricket, Kabaddi, and Volleyball with real-time scoring, live updates, and comprehensive match management.

## Features

- **Multi-Sport Support**: Cricket, Kabaddi, and Volleyball
- **Real-time Scoring**: Live score updates with sport-specific controls
- **Team Management**: Registration and management of teams and players
- **Live Match Tracking**: Ball-by-ball (Cricket), raid-by-raid (Kabaddi), point-by-point (Volleyball)
- **Match Scheduling**: Create and manage match fixtures
- **Responsive Design**: Mobile-friendly interface
- **Admin Dashboard**: Comprehensive match hosting and scoring interface

## Technology Stack

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Modern CSS with CSS Variables
- Font Awesome Icons
- Google Fonts (Inter)

### Backend
- Python Flask
- Appwrite Database (Cloud/self-hosted)
- RESTful API architecture

## Project Structure

```
frontend/
├── index.html              # Main landing page
├── admin.html              # Match creation interface
├── admin-scoring.html      # Live scoring interface
├── live_score.html         # Live matches display
├── register.html           # Team registration
├── match-details.html      # Match details view
├── modern-style.css        # Main stylesheet
└── js/                     # JavaScript modules
    ├── services/           # API services
    ├── config/             # Configuration
    └── utils/              # Utilities

backend/
├── app.py                  # Flask API server
├── config.py               # Database configuration
├── init_database.py        # Database initialization
└── requirements.txt        # Python dependencies
```

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js (optional, for development)
- Appwrite instance (cloud or self-hosted)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your Appwrite credentials
   ```

4. **Initialize database**
   ```bash
   cd backend
   python init_database.py
   ```

5. **Start the backend server**
   ```bash
   python app.py
   ```

6. **Open frontend**
   Open `frontend/index.html` in your browser or serve with a local server.

## Usage

### Creating a Match
1. Navigate to Admin page
2. Select sport type (Cricket/Kabaddi/Volleyball)
3. Choose two registered teams
4. Configure sport-specific settings (overs, duration, etc.)
5. Click "Start Match"

### Scoring a Match
1. After creating a match, you'll be redirected to the scoring interface
2. Configure toss details
3. Use sport-specific controls to update scores
4. Click "Save Progress" to save scores
5. Click "End Match" when finished

### Viewing Live Scores
- Visit the Live Scores page to see all ongoing matches
- Click on any match to view detailed statistics

## Scoring Controls

### Cricket
- Run buttons: 1, 2, 3, 4, 6
- Wicket button
- Extras: Wide (W, W+1 to W+4), No Ball (N, N+1 to N+6)
- Run out options

### Kabaddi
- Match timer (Start/Pause/Reset)
- Raid timer (30 seconds)
- Raid points: R1-R7
- Tackle points: T=1, Super Tackle: SP=2
- All Out: AL=2

### Volleyball
- Serve point buttons
- Set tracking
- Automatic set winner detection

## API Endpoints

### Matches
- `GET /api/matches` - List all matches
- `POST /api/matches` - Create new match
- `GET /api/matches/:id` - Get match details
- `POST /api/matches/:id/score` - Update scores
- `PUT /api/matches/:id/complete` - End match

### Teams
- `GET /api/teams` - List all teams
- `POST /api/teams/register` - Register new team

## Configuration

### Environment Variables (.env)
```
APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=your-project-id
APPWRITE_API_KEY=your-api-key
APPWRITE_DATABASE_ID=your-database-id
```

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@sportsarenahub.com or create an issue in the repository.

---

Built with ❤️ for Sports Lovers
