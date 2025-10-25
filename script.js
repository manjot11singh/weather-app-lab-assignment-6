// Function to fetch weather data from OpenWeatherMap API
async function fetchWeatherData(city) {
    // IMPORTANT: Make sure this key is correct and wait 1-2 hours for it to activate.
    const apiKey = '7049bd7d9e61f8a31edde0fde4549087'; 
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        // --- IMPROVED ERROR CHECKING ---
        if (data.cod !== 200) {
            let errorMsg = '';
            if (data.cod === "404") {
                errorMsg = 'City not found. Please enter a valid city name.';
            } else if (data.cod === "401") {
                errorMsg = 'Invalid API Key. Please wait for your key to activate (1-2 hours).';
            } else {
                errorMsg = `Error: ${data.message}`;
            }
            document.getElementById('weather-result').innerHTML = `<p style="color:red;">${errorMsg}</p>`;
            console.error("API Error:", data.message);
            return;
        }
        // --- END OF ERROR CHECKING ---

        console.log("Weather data:", data);

        // Update each DOM element separately for better styling control
        document.getElementById('city-name').innerText = data.name;
        document.getElementById('temperature').innerText = `${data.main.temp} °C`;
        document.getElementById('weather-description').innerText = data.weather[0].description;
        document.getElementById('humidity').innerText = `Humidity: ${data.main.humidity}%`;
        document.getElementById('wind-speed').innerText = `Wind Speed: ${data.wind.speed} m/s`;

    } catch (error) {
        // Handles network failures or parsing errors
        console.error("Network or parsing error:", error);
        document.getElementById('weather-result').innerHTML =
            `<p style="color:red;">Error fetching weather data. Please check your internet connection and try again.</p>`;
    }
}

// Event listener for Search button
document.getElementById('search-btn').addEventListener('click', function() {
    const city = document.getElementById('city-input').value.trim();
    if (!city) {
        document.getElementById('weather-result').innerHTML =
            `<p style="color:red;">Please enter a city name.</p>`;
        return;
    }
    fetchWeatherData(city);
});
