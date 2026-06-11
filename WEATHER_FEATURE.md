# Weather Dashboard - Feature Branch

A comprehensive weather dashboard application with real-time data from Open-Meteo API.

## 📋 Feature Overview

This branch (`feature/weather-dashboard`) adds a fully functional weather dashboard to the Framer Motion template with the following components:

### Components Added:

1. **WeatherDashboard.jsx** - Main dashboard container
   - Manages state for weather data, loading, and errors
   - Integrates geolocation API
   - Handles city search functionality

2. **CurrentWeather.jsx** - Current conditions display
   - Shows temperature, weather icon, description
   - Displays humidity and wind speed
   - Smooth animations with Framer Motion

3. **HourlyForecast.jsx** - 12-hour forecast
   - Displays hourly temperature and weather icons
   - Scrollable grid layout
   - Interactive hover effects

4. **WeatherCard.jsx** - Daily forecast card
   - Shows max/min temperatures
   - Weather icons with animations
   - Precipitation data

5. **SearchBar.jsx** - City search component
   - Search input with focus animations
   - Geocoding API integration
   - Real-time city lookup

### Features:

✨ **Real-time Weather Data**
- Powered by free Open-Meteo API
- No API key required
- Hourly, daily, and current weather

🌍 **Geolocation Support**
- Auto-detects user location
- Fallback to default city
- Smooth permission handling

🔍 **City Search**
- Search any city worldwide
- Geocoding integration
- Error handling

🎨 **Beautiful UI**
- Glassmorphism design
- Gradient backgrounds
- Responsive grid layouts
- Emoji weather icons

✨ **Smooth Animations**
- Framer Motion integration
- Staggered animations
- Hover and tap effects
- Loading spinner

📱 **Fully Responsive**
- Mobile-optimized
- Tablet support
- Desktop layout

## 🚀 Getting Started

### 1. Checkout this branch
```bash
git checkout feature/weather-dashboard
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

### 4. Open browser
Navigate to `http://localhost:3000`

## 📁 File Structure

```
src/
├── WeatherDashboard.jsx          # Main component
├── WeatherDashboard.css          # Dashboard styles
├── App.jsx                       # Updated for weather
├── App.css                       # App styles
├── components/
│   ├── CurrentWeather.jsx        # Current weather display
│   ├── CurrentWeather.css
│   ├── HourlyForecast.jsx        # 12-hour forecast
│   ├── HourlyForecast.css
│   ├── WeatherCard.jsx           # Daily forecast card
│   ├── WeatherCard.css
│   ├── SearchBar.jsx             # Search component
│   └── SearchBar.css
└── main.jsx                      # Vite entry
```

## 🌡️ API Integration

### Open-Meteo Forecast API
```
GET https://api.open-meteo.com/v1/forecast
Parameters:
- latitude: numeric
- longitude: numeric
- current: temperature_2m, relative_humidity_2m, weather_code, wind_speed_10m
- hourly: temperature_2m, weather_code
- daily: weather_code, temperature_2m_max, temperature_2m_min, precipitation_sum
- timezone: auto
```

### Open-Meteo Geocoding API
```
GET https://geocoding-api.open-meteo.com/v1/search
Parameters:
- name: city name
- count: 1
- language: en
- format: json
```

## 🎮 How to Use

1. **View Your Location**
   - Grant permission when prompted
   - Dashboard auto-loads weather

2. **Search a City**
   - Type city name in search bar
   - Press Enter or click search button
   - View updated weather

3. **Explore Forecasts**
   - Current weather with details
   - Scroll hourly forecast
   - View 7-day forecast

## 🎨 Design System

- **Primary Color**: Purple gradient (#667eea → #764ba2)
- **Glass Effect**: `backdrop-filter: blur(10px)`
- **Animations**: Framer Motion with 0.3-0.6s transitions
- **Breakpoint**: 768px for mobile

## 📊 Weather Codes

WMO Weather Interpretation Codes:
- 0: Clear sky ☀️
- 1-2: Mainly clear/Partly cloudy 🌤️
- 3: Overcast ☁️
- 45-48: Foggy 🌫️
- 51-65: Drizzle/Rain 🌧️
- 71-86: Snow 🌨️
- 95-99: Thunderstorm ⛈️

## 🔧 Customization

### Change Colors
Edit `WeatherDashboard.css`:
```css
background: linear-gradient(135deg, #NEW_COLOR 0%, #NEW_COLOR2 100%);
```

### Adjust Animation Timing
Edit component transition durations:
```jsx
transition={{ duration: 0.6 }} // Change duration
```

### Modify Forecast Length
Edit `HourlyForecast.jsx`:
```jsx
.slice(currentHourIndex, currentHourIndex + 12) // Change 12 to desired hours
```

## 📦 Dependencies

- react@^18.2.0
- framer-motion@^11.0.0
- vite@^4.0.0

## 🐛 Troubleshooting

**Issue: "City not found"**
- Check city name spelling
- Try alternative spellings
- Use full country names

**Issue: Geolocation not working**
- Check browser permissions
- Try incognito mode
- Check HTTPS requirement

**Issue: API rate limit**
- Open-Meteo has generous limits
- Wait a moment before retrying
- Check internet connection

## 🚀 Next Steps

After merging:
1. Run `npm run build` for production
2. Deploy to hosting service
3. Update main branch README
4. Close related issues

## 📝 Merge Checklist

- [ ] All components created
- [ ] Styles responsive and complete
- [ ] API integration working
- [ ] Animations smooth
- [ ] Error handling in place
- [ ] Mobile tested
- [ ] Code documented
- [ ] No console errors

---

Ready to merge! 🎉
