const modal = document.getElementById("foodModal");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalIngredients = document.getElementById("modal-ingredients");
const modalImage = document.getElementById("modal-image");
const specBox = document.getElementById("spec-box");
const item = document.querySelectorAll(".item");

let currentIndex = 0;
let foodItems = Array.from(document.querySelectorAll(".item"));


item.forEach((item, index) => {
item.addEventListener("click", ()  => {
currentIndex = index;
openModal(item);
});

});


function openModal(item) {
    modal.style.display = "flex";
    modalImage.src = item.dataset.image;
    modalTitle.textContent = item.dataset.name;
    modalPrice.textContent = item.dataset.price;
    modalIngredients.textContent = item.dataset.ingredients;
    specBox.value = "";
    closeDropdowns();  

}

document.querySelector(".close").onclick = () => {
    modal.style.display = "none";
};

document.querySelectorAll(".dropdown-header").forEach( header => {
    header.addEventListener("click", () => {
        const body = header.nextElementSibling;
        body.style.display = body.style.display === "block" ? "none" : "block";
        body.scrollIntoView({ behavior: 'smooth', block: 'start'});

    })

})

document.querySelector(".arrow.left").addEventListener("click", () => {
    navigateModal(-1);
});

document.querySelector(".arrow.right").addEventListener("click", () => {
    navigateModal(1);
});



function navigateModal(direction) {

    console.log("Current Index clicked: ");
    currentIndex += direction;

    if(currentIndex < 0) currentIndex = foodItems.length - 1;
    if(currentIndex >= foodItems.length ) currentIndex = 0;
    openModal(foodItems[currentIndex]);
}

function closeDropdowns() {
    document.querySelectorAll(".dropdown-body").forEach(body => {
        body.style.display = "none";
    });
}