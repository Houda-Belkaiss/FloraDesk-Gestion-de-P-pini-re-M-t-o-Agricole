const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");
const ajouterPlant = document.getElementById("ajoute-plante");
const dialog = document.getElementById("dialog");
const buttonAnnuler = document.getElementById("button-annuler");
const plantCard = document.getElementById("Plant-Card");


menu.addEventListener("click", function(){
    navbar.classList.toggle("hidden");
});

ajouterPlant.addEventListener("click", function(){
    dialog.showModal();
})
buttonAnnuler.addEventListener("click", function(){
    dialog.closeModal();
})
 const plantes =[];

async function getPlantes() {
    try {
        const response = await fetch("plants.json");
        console.log(await response.json());
        if (!response.ok) {
            throw new Error("Failed to load plantes");
        }
        plantes = await response.json();
        // console.log(plantes);

    } catch (error) {
        console.log(error);
       const div = document.createElement("div");
       div.className = "w-full min-h-[60vh] flex items-center justify-center error-container";

       const message = document.createElement("message");
       message.className = "font-bold text-[#795337] text-xl w-full";

       message.textContent = "Filed , try again ";

       div.appendChild(message);

       plantCard.appendChild(div);
    }
}
displayPlantes();


function displayPlants(plantes){
    try {
         if (plantes.length == 0) {
        const div = document.createElement("div");
        const p = document.createElement("p");
        p.className = "font-bold text-[#795337] text-xl w-full";
        p.textContent = `No products available at the moment`;
        div.appendChild(p);
        plantCard.appendChild(div);
    }
        
    } catch (error) {
        
    }
    if (plantes.length == 0) {
        const div = document.createElement("div");
        const p = document.createElement("p");
        p.className = "font-bold text-[#795337] text-xl w-full";
        p.textContent = ``
    }
}