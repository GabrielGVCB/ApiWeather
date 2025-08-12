const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherResult = document.getElementById('weather-result');
const errorMessage = document.getElementById('error-message');

const cityNameEl = document.getElementById('city-name');
const weatherIconEl = document.getElementById('weather-icon');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');

const apiKey = "CHAVE_API";


const getWeatherData = async (city) => {

    weatherResult.classList.add('hidden');
    errorMessage.classList.add('hidden');

    try {
        const geoApiUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;

        const geoResponse = await fetch(geoApiUrl);
        if (!geoResponse.ok) {
            throw new Error('Falha ao buscar as coordenadas da cidade.');
        }
        const geoData = await geoResponse.json();

        if (geoData.length === 0) {
            throw new Error('Cidade não encontrada. Verifique o nome e tente novamente.');
        }

        const { lat, lon, name: foundCityName } = geoData[0];
        const oneCallApiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=pt_br`; //&exclude=minutely,hourly,alerts

        const weatherResponse = await fetch(oneCallApiUrl);
        if (!weatherResponse.ok) {
            throw new Error('Falha ao buscar os dados do tempo.');
        }
        const weatherData = await weatherResponse.json();

        displayWeatherData(foundCityName, weatherData);

    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.classList.remove('hidden');
    }
};


const displayWeatherData = (cityName, data) => {

    const current = data;

    cityNameEl.textContent = cityName;
    temperatureEl.innerHTML = `${current.main.temp}&deg;C`;
    descriptionEl.textContent = current.weather.description;
    humidityEl.textContent = `${current.main.humidity}%`;
    windSpeedEl.textContent = `${current.wind.speed} km/h`;

    const iconCode = current.weather[0].icon;
    weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherResult.classList.remove('hidden');
};


searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    }
});

cityInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherData(city);
        }
    }
});