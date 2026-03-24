// Sélection du total
let total = document.querySelector(".total");

// Fonction pour mettre à jour le total
function updateTotal() {
  let sum = 0;

  document.querySelectorAll(".card").forEach(card => {
    let price = parseFloat(card.querySelector(".price").textContent);
    let quantity = parseInt(card.querySelector(".quantity").textContent);

    sum += price * quantity;
  });

  total.textContent = sum + " $";
}

// Boutons +
document.querySelectorAll(".plus").forEach(btn => {
  btn.addEventListener("click", function () {
    let quantityElem = this.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantityElem.textContent);
    quantityElem.textContent = quantity + 1;

    updateTotal();
  });
});

// Boutons -
document.querySelectorAll(".minus").forEach(btn => {
  btn.addEventListener("click", function () {
    let quantityElem = this.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantityElem.textContent);

    if (quantity > 0) {
      quantityElem.textContent = quantity - 1;
      updateTotal();
    }
  });
});

// Supprimer un article
document.querySelectorAll(".delete").forEach(btn => {
  btn.addEventListener("click", function () {
    this.closest(".card").remove();
    updateTotal();
  });
});

// Bouton like ❤️
document.querySelectorAll(".like").forEach(btn => {
  btn.addEventListener("click", function () {
    this.classList.toggle("liked");
  });
});

// Initialisation du total
updateTotal();



function sahi () {

    console.log("sahi");
    
    
}


console.log(sahi);
console.log( typeof sahi);