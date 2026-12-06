const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");
const ajouterPlant = document.getElementById("ajoute-plante");
const dialog = document.getElementById("dialog");
const buttonAnnuler = document.getElementById("button-annuler");
const plantCard = document.getElementById("Plant-Card");
const form = document.getElementById("forme");
const userName = document.getElementById("userName");
const scientificName = document.getElementById("scientificName");
const quantité = document.getElementById("quantité");
const price = document.getElementById("price");
const URLimage = document.getElementById("URLimage");
const errorName = document.getElementById("error-name");
const errorScientificName = document.getElementById("error-scientificName");
const errorQuantité = document.getElementById("error-quantité");
const errorPrix = document.getElementById("error-prix");
const errorImage = document.getElementById("error-image");
const catégorie = document.getElementById("Catégorie");
const categoryError = document.getElementById("category-error");
const expositionError = document.getElementById("exposition-error");
const wateringError = document.getElementById("watering-error");
const exposition = document.getElementById("Exposition");
const watering = document.getElementById("watering");
const buttonEnregistrer = document.getElementById("button-enregistrer");

const dialog2 = document.getElementById("dialog2");
const buttonModifier = document.getElementById("button-Modifier");
const userNamUpdate = document.getElementById("userNameUpdate");
const scientificNameUpdate = document.getElementById("scientificNameUpdate");
const quantitéUpdate = document.getElementById("quantitéUpdate");
const priceUpdate = document.getElementById("priceUpdate");
const URLimageUpdate = document.getElementById("URLimageUpdate");
const CatégorieUpdate = document.getElementById("CatégorieUpdate");
const ExpositionUpdate = document.getElementById("ExpositionUpdate");
const wateringUpdate = document.getElementById("wateringUpdate");
const references = document.querySelector(".references");
const somme = document.querySelector(".total");
const valeurTotal = document.querySelector(".valeurTotal");
const buttonAnnulerUpdate = document.getElementById("button-annulerUpdate");
const category = document.getElementById("category");
const recherche = document.getElementById("recherche");
const trie = document.getElementById("trie");
const réinitialiser = document.getElementById("réinitialiser");

let plantes = [];

menu.addEventListener("click", function () {
  navbar.classList.toggle("hidden");
});

ajouterPlant.addEventListener("click", function () {
  dialog.showModal();
});
buttonAnnuler.addEventListener("click", function () {
  dialog.close();
});

buttonAnnulerUpdate.addEventListener("click", function () {
  dialog2.close();
});

userName.addEventListener('input', function(){
    validationName(userName.value);
})


scientificName.addEventListener('input', function () {
    validationScientificName(scientificName.value);
})



quantité.addEventListener('input', function () {
   validationQuantité(quantité.value);
})

price.addEventListener('input', function () {
   validationPrice(price.value);
})


URLimage.addEventListener('input', function () {
    validationURLimage(URLimage.value);
})


catégorie.addEventListener("change", function () {
    selectCategory(catégorie.value);
});


watering.addEventListener("change", function () {
    validationWatering(watering.value);
});
exposition.addEventListener("change", function () {
    validationExposition(exposition.value);
});
getPlantes();

async function getPlantes() {
  try {
    const response = await fetch("plants.json");
    console.log(response.ok);

    if (!response.ok) {
      throw new Error(" failed , try again");
    }
    plantes = await response.json();
    // console.log(plantes.plants);
    plantes = plantes.plants;
    displayPlantes(plantes);
    validationDeStock(plantes);
    displayReferense(plantes);
    displayQuantite(plantes);
    displayValeurTotal(plantes);
      updatePlante(plantes);
    suppimePlant(plantes);
  } catch (error) {
    console.log(error);
    const div = document.createElement("div");
    div.className = "card";

    const message = document.createElement("p");
    message.className = "message";
    message.textContent = "Failed, try again";

    div.appendChild(message);
    plantCard.appendChild(div);
  }
}

function displayPlantes(plantesAffiche) {
  try {
    plantCard.innerHTML = "";
    if (plantesAffiche.length == 0) {
      const div = document.createElement("div");
      div.className = "card";
      const message = document.createElement("p");
      message.className = "message";
      message.textContent = "Aucun plante disponible pour le moment.";
      div.appendChild(message);
      plantCard.appendChild(div);
      return;
    }
    plantesAffiche.forEach((element) => {
      plantCard.innerHTML += ` <div class="w-full bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm ">
            <div class="w-full h-52 overflow-hidden">
                <img src="${element.image}" alt="${element.name}" class="w-full h-full object-cover">
            </div>
            <div class="p-5">
             <div class="mb-4">
                <div class="flex flex-wrap justify-between items-start gap-2">
                    <h2 class="font-bold text-xl text-gray-800"> ${element.name}</h2>
                     <span class="text-xs font-semibold bg-green-100 text-green-800 px-3 py-1 rounded-full whitespace-nowrap"> ${element.category}</span>
                       </div>
                      <p class="text-sm italic text-gray-500 mt-1">${element.scientificName}</p>
                </div>
                <div class="space-y-3 text-sm text-gray-600"id="${element.name}">
               <p><span class="font-semibold text-green-900">Quantité :</span>${element.quantity} </p>
               <p> <span class="font-semibold text-green-900">Exposition :</span>  ${element.exposition} </p>
               <p>  <span class="font-semibold text-green-900">Arrosage :</span>  ${element.watering}  </p>
                <p>
                <span class="font-semibold text-green-900">Prix :</span>
                <span class="font-bold text-green-800">${element.price} DH</span> </p>
                </div>
                </div>
            <div class="flex gap-6">
                <button id="${element.id}" type="button" class="modifier rounded-lg  w-1/2 bg-amber-100 text-amber-900 p-2">Modifier</button>
                <button id="${element.id}" type="button" class="supprimer rounded-lg  w-1/2 bg-red-50 text-red-600 p-2 ">Supprimer</button>
         </div>
            </div>
            </div>`;
    });
    suppimePlant(plantes);
  } catch (error) {
    console.log(error);
    const div = document.createElement("div");
    div.className = "card";
    const message = document.createElement("p");
    message.className = "message";
    message.textContent = "Aucun plante .";
    div.appendChild(message);
    plantCard.appendChild(div);
  }
}

function validationDeStock(plantes) {
  // console.log(plantes);
  plantes.forEach((element) => {
    if (Number(element.quantity) <= 5) {
      const quantity = document.getElementById(element.name);
      //  console.log(quantity);

      const paraghrape = document.createElement("p");
      paraghrape.className =
        "px-2 py-1 text-xs font-semibold text-white bg-red-600 rounded";
      paraghrape.textContent = "Stock critique";
      quantity.appendChild(paraghrape);
    }
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  validationForm();
});

function validationForm() {
  const validName = validationName(userName.value);
  const validSientificName = validationScientificName(scientificName.value);
  const validQuantite = validationQuantité(quantité.value);
   const validcategory = selectCategory(catégorie.value);
  const validexposition = validationExposition(exposition.value);
 const validwatering = validationWatering(watering.value)
  const validPrice = validationPrice(price.value);
  const validURL = validationURLimage(URLimage.value);
  if (
    validName === false ||
    validSientificName === false ||
    validQuantite === false ||
    validPrice === false ||
    validURL === false ||
    validcategory == false ||
    validexposition == false ||
    validwatering == false
  ) {
    return;
  }

  const plant = {
    id: Date.now(),
    name: userName.value,
    scientificName: scientificName.value,
    category: catégorie.value,
    exposition: exposition.value,
    watering: watering.value,
    quantity: Number(quantité.value),
    price: Number(price.value),
    image: URLimage.value,
  };

  userName.value = "";
  scientificName.value = "";
  catégorie.value = "Choisir une catégorie";
  exposition.value = "All";
  watering.value = "All";
  quantité.value = "";
  price.value = "";
  URLimage.value = "";
  console.log(plant);
  plantes.push(plant);
  dialog.close();
  console.log(plantes);
  displayPlantes(plantes);
  validationDeStock(plantes);
  displayQuantite(plantes);
  displayReferense(plantes);
  displayValeurTotal(plantes);

}

function validationName(userName) {
  if (userName.trim() === "") {
    errorName.textContent = "Name is required";
    return false;
  }
  const nameRegex = /^[a-zA-Z ]{3,}$/;
  //console.log(nameRegex.test("12Houd"));
  if (!nameRegex.test(userName)) {
    errorName.textContent = "Name is non valide";
    return false;
  }
  errorName.textContent = "";
  return true;
}

function validationScientificName(scientificName) {
  if (scientificName.trim() === "") {
    errorScientificName.textContent = "scientificName is required";
    return false;
  }
  const nameRegex = /^[a-zA-Z ]{3,}$/;

  if (!nameRegex.test(scientificName)) {
    errorScientificName.textContent = "scientificName is non valide";
    return false;
  }
  errorScientificName.textContent = "";
  return true;
}
function selectCategory(catégorie){
    if (catégorie === "All") {
         categoryError.textContent = "Veuillez choisir une catégorie";
        categoryError.className = "text-red-500";
        return false;
    }
    categoryError.textContent = "";
    return true;
}



function validationExposition(exposition) {
    if (exposition === "All") {
        expositionError.textContent = "Veuillez choisir une exposition";
        expositionError.className = "text-red-500";
        return false;
    }

    expositionError.textContent = "";
    return true;
}

function validationWatering(watering) {
    if (watering === "All") {
        wateringError.textContent = "Veuillez choisir une watering";
        wateringError.className = "text-red-500";
        return false;
    }

    wateringError.textContent = "";
    return true;
}

function validationQuantité(quantité) {
  if (quantité.trim() === "") {
    errorQuantité.textContent = "scientificName is required";
    return false;
  }
  if (quantité <= 0) {
    errorQuantité.textContent = "Invalid quantity. It must be greater than 0";
    return false;
  }
  errorQuantité.textContent = "";
  return true;
}
function validationPrice(price) {
  if (price.trim() === "") {
    errorPrix.textContent = "price is required";
    return false;
  }
  if (price <= 0) {
    errorPrix.textContent = "Invalid price. It must be greater than 0";
    return false;
  }
  errorPrix.textContent = "";
  return true;
}
function validationURLimage(URLimage) {
  if (URLimage.trim() === "") {
    errorImage.textContent = "URL image is required";
    return false;
  }

  const urlImageRegex = /^https?:\/\/.+$/i;
  //console.log(urlImageRegex.test("hhhh"));
  if (!urlImageRegex.test(URLimage)) {
    errorImage.textContent = "url image is non valide";
    return false;
  }
  errorImage.textContent = "";
  return true;
}
function updatePlante(plantes) {
  const modifierBtn = plantCard.querySelectorAll(".modifier");
  // console.log(modifierBtn);
  let plantUpdate;
  modifierBtn.forEach((plant) => {
    plant.addEventListener("click", function (event) {
      console.log(event.target.id);
      dialog2.showModal();
      plantUpdate = plantes.find((element) => element.id == event.target.id);
      console.log(plantUpdate);
      userNamUpdate.value = plantUpdate.name;
      scientificNameUpdate.value = plantUpdate.scientificName;
      CatégorieUpdate.value = plantUpdate.category;
      ExpositionUpdate.value = plantUpdate.exposition;
      wateringUpdate.value = plantUpdate.watering;
      quantitéUpdate.value = plantUpdate.quantity;
      priceUpdate.value = plantUpdate.price;
      URLimageUpdate.value = plantUpdate.image;
    });
  });

  buttonModifier.addEventListener("click", function (event) {
    event.preventDefault();
    plantUpdate.name = userNamUpdate.value;
    plantUpdate.scientificName = scientificNameUpdate.value;
    plantUpdate.category = CatégorieUpdate.value;
    plantUpdate.exposition = ExpositionUpdate.value;
    plantUpdate.watering = wateringUpdate.value;
    plantUpdate.quantity = quantitéUpdate.value;
    plantUpdate.price = priceUpdate.value;
    plantUpdate.image = URLimageUpdate.value;

    console.log(plantes);
    dialog2.close();
    displayPlantes(plantUpdate);
    validationDeStock(plantes);
  });
}

function displayReferense(plantes) {
  let newplantes = plantes.filter((plant) => plant.quantity > 0);
  references.textContent = newplantes.length;
}

function displayQuantite(plantes) {
  const total = plantes.reduce((acc, element) => {
    return acc + Number(element.quantity);
  }, 0);
  // console.log(total);
  somme.textContent = total;
}

function displayValeurTotal(plantes) {
  const somme = plantes.reduce((acc, element) => {
    return acc + Number(element.quantity) * Number(element.price);
  }, 0);
  valeurTotal.textContent = somme;
}

function suppimePlant(plantes) {
  const supprimeBtn = plantCard.querySelectorAll(".supprimer");
  supprimeBtn.forEach((button) => {
    button.addEventListener("click", function (event) {
      console.log(event.target.id);
      swal
        .fire({
          title: "confirme",
          text: "Vous douvais supprimer c'est plante",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Confirmer",
          cancelButtonText: "Annuler",
        })
        .then((result) => {
          //console.log(result.isConfirmed);
          if (result.isConfirmed) {
            let findIndexPlant = plantes.findIndex(
              (element) => element.id == event.target.id,
            );
            console.log(findIndexPlant);
            plantes.splice(findIndexPlant, 1);
            console.log(plantes);
            displayPlantes(plantes);
            displayReferense(plantes);
            displayQuantite(plantes);
            displayValeurTotal(plantes);
          }
        });
    });
  });
}

category.addEventListener("change", function () {
  filtrePlantes();
});
recherche.addEventListener("input", function () {
  filtrePlantes();
});

trie.addEventListener("change", function () {
  filtrePlantes();
});

réinitialiser.addEventListener("click", function () {
  recherche.value = "";
  category.value = "All";
  trie.value = "All";
  filtrePlantes();
});

function filtrePlantes() {
  let newPlantes = [...plantes];
  if (recherche.value.trim() != "") {
    newPlantes = newPlantes.filter(
      (plant) =>
        plant.name.toLowerCase().includes(recherche.value.trim().toLowerCase()) ||
        plant.scientificName.toLowerCase().includes(recherche.value.trim().toLowerCase()),
    );
  }
  if (category.value !== "All") {
    newPlantes = newPlantes.filter(
      (element) => element.category === category.value,
    );
  }
  if (trie.value === "Nom A-Z") {
    newPlantes.sort((a, b) => {
      return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
    });
  }
  if (trie.value === "Nom Z-A") {
    newPlantes.sort((a, b) => {
      return b.name.toLowerCase().localeCompare(a.name.toLowerCase());
    });
  }
  if (trie.value === "Prix croissant") {
    newPlantes.sort((a, b) => {
      return a.price - b.price;
    });
  }
  if (trie.value === "Prix décroissant") {
    newPlantes.sort((a, b) => {
      return b.price - a.price;
    });
  }
  if (trie.value === "Quantité en stock coissant") {
    newPlantes.sort((a, b) => {
      return a.quantity - b.quantity;
    });
    // console.log(newPlantes);
  }

  if (trie.value === "Quantité en stock décoissant") {
    newPlantes.sort((a, b) => {
      return b.quantity - a.quantity;
    });
    console.log(newPlantes);
  }

  displayPlantes(newPlantes);
}
