const apiKey = 'bdaa9036a5a341cf8dc22510260407';

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherResult = document.getElementById('weather-result');
const errorMessage = document.getElementById('error-message');

const cityName = document.getElementById('city-name');
const localTime = document.getElementById('local-time');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');

const feelsLike = document.getElementById('feels-like');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const uvIndex = document.getElementById('uv-index');

async function buscarDados() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Por favor, digite o nome de uma cidade.");
        return;
    }

    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no&lang=pt`;

    try {
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
            throw new Error('Cidade não encontrada');
        }

        const data = await response.json();

        errorMessage.classList.add('hidden');
        weatherResult.classList.remove('hidden');

        cityName.textContent = `${data.location.name}, ${data.location.region} - ${data.location.country}`;
        localTime.textContent = `Hora Local: ${data.location.localtime}`;
        
        weatherIcon.src = `https:${data.current.condition.icon}`;
        weatherIcon.alt = data.current.condition.text;
        
        temperature.textContent = `${Math.round(data.current.temp_c)}°C`;
        condition.textContent = data.current.condition.text;

        feelsLike.textContent = `${Math.round(data.current.feelslike_c)}°C`;
        humidity.textContent = `${data.current.humidity}%`;
        windSpeed.textContent = `${data.current.wind_kph} km/h`;
        pressure.textContent = `${data.current.pressure_mb} mb`;
        visibility.textContent = `${data.current.vis_km} km`;
        uvIndex.textContent = data.current.uv;

    } catch (error) {
        weatherResult.classList.add('hidden');
        errorMessage.classList.remove('hidden');
        console.error('Erro ao buscar dados:', error);
    }
}

searchBtn.addEventListener('click', buscarDados);

cityInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        buscarDados();
    }
});