// OpenWeatherMap API key - Free tier key
// Get your free API key at: https://openweathermap.org/api
const API_KEY = '2f35909e5f21baaf3ac5499d5c3ef6b1'; // Replace with your OpenWeatherMap API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Elements
const loadingDiv = document.getElementById('loading');
const weatherInfo = document.getElementById('weatherInfo');
const errorDiv = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    getWeather();
});

// Get user's location and fetch weather
function getWeather() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser.');
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeather(latitude, longitude);
        },
        (error) => {
            let message = 'Unable to get your location. ';
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    message += 'Please enable location access in your browser settings.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    message += 'Location information is unavailable.';
                    break;
                case error.TIMEOUT:
                    message += 'Request timeout. Please try again.';
                    break;
                default:
                    message += 'An unknown error occurred.';
            }
            showError(message);
        }
    );
}

// Fetch weather data from OpenWeatherMap API
function fetchWeather(latitude, longitude) {
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('Please set your OpenWeatherMap API key in script.js');
        return;
    }

    const url = `${API_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;

    fetch(url)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Weather API error: ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            displayWeather(data);
        })
        .catch((error) => {
            showError(`Failed to fetch weather data: ${error.message}`);
        });
}

// Display weather information
function displayWeather(data) {
    const { name, sys, coord, main, weather, wind, clouds, visibility } = data;

    // Location
    document.getElementById('location').textContent = `${name}, ${sys.country}`;
    document.getElementById('coordinates').textContent = `${coord.lat.toFixed(2)}°, ${coord.lon.toFixed(2)}°`;

    // Temperature and condition
    document.getElementById('temp').textContent = Math.round(main.temp);
    document.getElementById('description').textContent = weather[0].main;
    document.getElementById('feelsLike').textContent = `Feels like ${Math.round(main.feels_like)}°C`;

    // Details
    document.getElementById('humidity').textContent = `${main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${wind.speed.toFixed(1)} m/s`;
    document.getElementById('pressure').textContent = `${main.pressure} hPa`;
    document.getElementById('visibility').textContent = `${(visibility / 1000).toFixed(1)} km`;

    // Show weather info and hide loading
    loadingDiv.style.display = 'none';
    weatherInfo.style.display = 'block';
    errorDiv.style.display = 'none';
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    loadingDiv.style.display = 'none';
    weatherInfo.style.display = 'none';
    errorDiv.style.display = 'block';
}
