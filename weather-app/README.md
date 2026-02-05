# Weather App

A simple, responsive weather application that displays current weather information based on your device's geolocation.

## Features

- **Auto-detection**: Automatically detects your location using browser geolocation
- **Real-time Weather**: Fetches current weather data from OpenWeatherMap API
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Detailed Information**: Shows temperature, humidity, wind speed, pressure, and visibility
- **Beautiful UI**: Modern gradient background with smooth animations

## Setup Instructions

### 1. Get an API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Copy your API key from the dashboard
4. Open `script.js` and replace `YOUR_API_KEY_HERE` with your actual API key

### 2. Run the App

Simply open `index.html` in your web browser:

- **Windows**: Double-click `index.html` or right-click and select "Open with" > your browser
- **Mac/Linux**: Double-click `index.html` or open it from your file explorer

Alternatively, you can use VS Code's Live Server extension:
1. Install the Live Server extension
2. Right-click on `index.html` and select "Open with Live Server"

## How It Works

1. The app requests permission to access your location
2. Once granted, it gets your latitude and longitude
3. It sends this data to the OpenWeatherMap API
4. The API returns current weather information
5. The app displays the data in a beautiful, easy-to-read format

## Required Permissions

- **Location**: The app needs access to your device's location to fetch local weather data

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with HTML5 Geolocation support

## Troubleshooting

- **"Please enable location access"**: Check your browser's location permissions for this site
- **"Please set your OpenWeatherMap API key"**: Make sure you've added your API key to `script.js`
- **Weather data not loading**: Verify your API key is correct and you have internet connection

## License

Free to use and modify for personal projects.
