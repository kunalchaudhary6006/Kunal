async function getWeather(){
            let query = document.getElementById('city').value;
            if(!query) query = "51.52,-0.11"; // London default
            const [lat, lon] = query.split(',');
            try {
                const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
                const data = await res.json();
                document.getElementById('weather-info').innerHTML = `
                    <div class="text-7xl font-bold mb-4">${data.current_weather.temperature}°C</div>
                    <div class="text-2xl text-blue-200">Wind: ${data.current_weather.windspeed} km/h</div>
                `;
            } catch(e) {
                document.getElementById('weather-info').innerHTML = '<p class="text-red-400">Failed to fetch. Try format "lat,lon"</p>';
            }
        }
        getWeather();