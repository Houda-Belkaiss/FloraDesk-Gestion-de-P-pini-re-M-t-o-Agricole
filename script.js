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

async function displayPlantes() {
    try {
        const response = await fetch("plants.json");
        console.log(await response.json());
        if (!response.ok) {
            throw new Error("Failed to load plantes");
        }
        plantes = await response.json();
         console.log(plantes);
        
        
    } catch (error) {
        
    }
}
displayPlantes();