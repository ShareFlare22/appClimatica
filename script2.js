const urlBase = 'https://api.open-meteo.com/v1/forecast';
const API_KEY = 'xgBrsft2jvAn9XMQ';

document.getElementById('searchButton').addEventListener('click', () => {
    const city = document.getElementById('cityInput').value;
    if (city) {
        fetchWeatherData(city);
    } else {
        alert('Por favor, ingrese una ciudad valida.');
    }
});

function fetchWeatherData(city) {
    fetch(`https://www.meteoblue.com/en/server/search/query3?query=${city}&apikey=${API_KEY}`)
    .then(data => data.json())
    .then(data => {
        let cityName = data.results[0].name;
        let country = data.results[0].country;
        let state = data.results[0].admin1;
        console.log(data);
        const lat = data.results?.[0]?.lat;
        const lon = data.results?.[0]?.lon;
        if (lat && lon) {
            fetch(`${urlBase}?latitude=${lat}&longitude=${lon}&current=temperature_2m,precipitation,relative_humidity_2m,apparent_temperature,is_day,weather_code,cloud_cover&forecast_days=1`)
            .then(response => response.json())
            .then(response => {
                console.log(response);
                showWeatherData(response, cityName, state, country);
            })               
        } else {
        alert ('Por favor, ingrese una ciudad valida.');
        }
    })
}

function showWeatherData(response, cityName, state, country) {
    const responsiveData = document.getElementById('responsiveData');
    responsiveData.innerHTML = ``;
    const ciudad = cityName;
    const provincia = state;
    const pais = country;
    const temperatura = response.current.temperature_2m;
    const precipitacion = response.current.precipitation;
    const humedad = response.current.relative_humidity_2m;
    const temperaturaAparente = response.current.apparent_temperature;
    const esDeDia = response.current.is_day ? 'Sí' : 'No';
    const nubosidad = response.current.cloud_cover;


    const cityInfo = document.createElement('h2')
    cityInfo.textContent = `${ciudad}, ${provincia}, ${pais}`

    const tempInfo = document.createElement('p')
    tempInfo.textContent = `La temperatura es: ${Math.floor(temperatura)}ºC`

    const sensacionTermicaInfo = document.createElement('p')
    sensacionTermicaInfo.textContent = `La sensacion terminca es: ${Math.floor(temperaturaAparente)}ºC`

    const humidityInfo = document.createElement('p')
    humidityInfo.textContent = `La humedad es del ${humedad}%`

    const precipitacionInfo = document.createElement('p')
    precipitacionInfo.textContent = `Se esperan ${precipitacion}mm de precipitacion`

    const nubosidadInfo = document.createElement('p')
    nubosidadInfo.textContent = `La nubosidad es del ${nubosidad}%`

    const diaNoche = document.createElement('p')
    diaNoche.textContent = `¿Es de día? ${esDeDia}`

    responsiveData.appendChild(cityInfo);
    responsiveData.appendChild(tempInfo);
    responsiveData.appendChild(sensacionTermicaInfo);
    responsiveData.appendChild(humidityInfo);
    responsiveData.appendChild(diaNoche);
    responsiveData.appendChild(nubosidadInfo);
    responsiveData.appendChild(precipitacionInfo);
}