const ville = document.getElementById("ville");
const température = document.querySelector(".température");
const information = document.querySelector(".information");
const conseil = document.querySelector(".conseil");
const titre = document.querySelector(".titre");


async function getVille() {
    try {
        const response = await fetch("ville.json");
        //console.log(await response.json());
        let villes = await response.json();
        villes.forEach((element) => {
      const option = document.createElement("option");
      option.textContent = `${element.ville}`;
      ville.appendChild(option);
    });
    } catch (error) {
        console.log(error);
        
    }
}
getVille();

ville.addEventListener('change', function () {
    console.log(ville.value);
    getAPI(ville.value)
})


async function getAPI(ville) {
    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&format=json`);
        let data = await response.json();
        let result = data.results;
          getApiMétio(result);
      // console.log(result[0]); 
    } catch (error) {
        console.log(error);
       
        
    }
}


async function getApiMétio(result){
    température.textContent = "";
    information.textContent = "";
    try {
        if (result.length == 0) {
        conseil.textContent = "Ville introuvable";
        return;
    }
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${result[0].latitude}&longitude=${result[0].longitude}&current=temperature_2m,precipitation,weather_code,wind_speed_10m,relative_humidity_2m`);
       // const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${result[0].latitude}&longitude=${result[0].longitude}&hourly=temperature_2m&current=temperature_2m,precipitation,weather_code,wind_speed_10m,rain,relative_humidity_2m,apparent_temperature,is_day,showers,snowfall,cloud_cover,pressure_msl,surface_pressure,wind_direction_10m,wind_gusts_10m`)
        const métio = await response.json();
        console.log(métio);
        //console.log(métio.current);
        
        const h2 = document.createElement("h2");
        h2.className = "text-4xl font-bold text-blue-700 text-center";
        h2.textContent = `${métio.current.temperature_2m} °C`;
        température.appendChild(h2);

         const windSpeed = document.createElement("p");
         windSpeed.className = "text-sm text-gray-700 mb-3";
        windSpeed.textContent = `la vitesse du vent:${métio.current.wind_speed_10m} km/h`;
        information.appendChild(windSpeed);

         const Precipitation = document.createElement("p");
         Precipitation.className = "text-sm text-gray-700 mb-3";
        Precipitation.textContent = ` Precipitation :${métio.current.precipitation} mm`;
        information.appendChild(Precipitation);

         const humidity = document.createElement("p");
         humidity.className = "text-sm text-gray-700";
        humidity.textContent = ` Humidity :${métio.current.relative_humidity_2m} `;
        information.appendChild(humidity);
        
        if (métio.current.temperature_2m >= 35) {
            return conseil.textContent = "Strong heat: watch plant hydration";
        }
         if (métio.current.temperature_2m <= 5) {
            return conseil.textContent = "Cold: protect plants from frost";
        }
        if (métio.current.wind_speed_10m >= 40) {
            return conseil.textContent = "Strong wind: protect fragile plants";
        }

         return conseil.textContent = "Normal conditions: regular care";

    } catch (error) {
        console.log(error);  
        const h2 = document.createElement("h2");
        h2.textContent = `ville introuvable` ;
         température.appendChild(h2);
         conseil.textContent = "";
    
    }
    
}



