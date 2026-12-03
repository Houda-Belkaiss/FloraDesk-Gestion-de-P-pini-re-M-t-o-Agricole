const ville = document.getElementById("ville");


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
        
    }
}
getVille();

ville.addEventListener('change', function () {
    console.log(ville.value);
    getAPI(ville.value)
})

//api : https://geocoding-api.open-meteo.com/v1/search?name=agadir&count=1&language=en&format=json

async function getAPI(ville) {
    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&format=json`);
        console.log(await response.json());
        
    } catch (error) {
        console.log(error);
        
    }
}

