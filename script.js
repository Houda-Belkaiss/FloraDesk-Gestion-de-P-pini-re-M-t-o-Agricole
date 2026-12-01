
const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");
const ajouterPlant = document.getElementById("ajoute-plante");
const dialog = document.getElementById("dialog");
const buttonAnnuler = document.getElementById("button-annuler");
const plantCard = document.getElementById("Plant-Card");

let plantes = [];

menu.addEventListener("click", function(){
    navbar.classList.toggle("hidden");
});

ajouterPlant.addEventListener("click", function(){
    dialog.showModal();
})
buttonAnnuler.addEventListener("click", function(){
    dialog.closeModal();
})
 
getPlantes();

async function getPlantes() {
   try {
    const response = await fetch("plants.json");
    console.log(response.ok);
    
    if (!response.ok) {
        throw new Error(" failed , try again");
    }
   let allPlantes = await response.json();
   // console.log(plantes.plants);
   plantes = allPlantes.plants;
    displayPlantes(plantes);
    validationDeStock(plantes);
    
    
    
   } catch (error) {
    console.log(error);
    const div = document.createElement("div");
    div.className = "card";

    const message = document.createElement("message");
    message.className = "message";
    message.textContent = ("Failed, try again");

    div.appendChild(message);
   plantCard.appendChild(div);
    
   }
}

async function displayPlantes(plantes) {
    try {
        if (plantes.length == 0) {
            const div = document.createElement("div");
          div.className = "card";
         const message = document.createElement("message");
         message.className = "message";
        message.textContent = ("Aucun plante disponible pour le moment.");
         div.appendChild(message);
         plantCard.appendChild(div);
        return; 
     }
    // console.log(plantes);
     plantCard.innerHTML = "";
     plantes.forEach(element => {
     plantCard.innerHTML += ` <div class="w-full border rounded-xl overflow-hidden shadow-sm ">
            <div class="w-full h-48">
                <img src="${element.image}" alt="" class="w-full h-full object-cover">
            </div>
            <div class="p-3 ">
                <div class="flex flex-wrap justify-between items-center gap-2">
                    <h2 class="font-bold text-2xl"> ${element.name}</h2>
                    <p class="border  p-1 rounded-lg bg-green-300">${element.category}</p>
                </div>
                <div>
                <div class="flex gap-5"id="${element.name}">
                     <p><span class="text-green-900 text-lg px-2 sm:pl-9"> Quantité:</span>${element.quantity}</p>
                     
                </div>
                <p><span class="text-green-900 text-lg px-2 sm:pl-9">   Prix:</span>${element.price} DH </p>
                </div>
            <div class="flex gap-6">
                <button type="button" class="border rounded-lg  w-1/2 bg-amber-100 text-amber-900 p-2">Modifier</button>
                <button type="button" class="border rounded-lg  w-1/2 bg-red-50 text-red-600 p-2 ">Supprimer</button>
         </div>
            </div>
            </div>`   
     });

    } catch (error) {
        console.log(error);
          const div = document.createElement("div");
          div.className = "card";
         const message = document.createElement("message");
         message.className = "message";
        message.textContent = ("Aucun plante .");
         div.appendChild(message);
         plantCard.appendChild(div); 
    }
}


 function validationDeStock(plantes){
   // console.log(plantes);
         plantes.forEach(element => {
        if (element.quantity <= 5) {
            const quantity = document.getElementById(element.name);
                const paraghrape = document.createElement("p");
             paraghrape.className = "px-2 py-1 text-xs font-semibold text-white bg-red-600 rounded";
            paraghrape.textContent = "Stock critique";
           quantity.appendChild(paraghrape);
        
        }
    })
}
    
   







