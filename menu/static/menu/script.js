const modal = document.getElementById("foodModal");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalIngredients = document.getElementById("modal-ingredients");
const modalImage = document.getElementById("modal-image");
const specBox = document.getElementById("spec-box");
const items = document.querySelectorAll("[data-modal = 'true']");
const save = document.getElementById("save-spec");


let currentIndex = 0;
let foodItems = Array.from(items);


items.forEach((item, index) => {
item.addEventListener("click", ()  => {
currentIndex = index;
openModal(item);
});

});


function openModal(item) {
    modal.classList.remove("hidden");

    modalImage.src = item.dataset.image;
    modalTitle.textContent = item.dataset.name;
    modalPrice.textContent = item.dataset.price;
    modalIngredients.innerHTML = "<ul class='list-disc pl-4'>" +
    item.dataset.ingredients.split(",")
        .map(ing => `<li>${ing.trim()}</li>`)
        .join("") +
    "</ul>";
    specBox.value = "";

    resetDropdowns();  

}

document.querySelector(".close").onclick = () => {
    modal.classList.add("hidden");
};

document.querySelectorAll(".dropdown-header").forEach( header => {
    const body = header.parentElement.querySelector(".dropdown-body");
    const arrow = header.querySelector("span");

    header.addEventListener("click", () => {

        body.classList.toggle("hidden"); 
        
        if(body.classList.contains("hidden")) {
            arrow.textContent = "▼";
        } else {
            arrow.textContent = "▲";
        }

    });

});

document.querySelector(".arrow.left").addEventListener("click", () => {
    navigateModal(-1);
});

document.querySelector(".arrow.right").addEventListener("click", () => {
    navigateModal(1);
});



function navigateModal(direction) {
    currentIndex += direction;

    if(currentIndex < 0) currentIndex = foodItems.length - 1;
    if(currentIndex >= foodItems.length ) currentIndex = 0;
    openModal(foodItems[currentIndex]);
}

function resetDropdowns() {
    document.querySelectorAll(".dropdown-body").forEach(body => {
        body.classList.add("hidden");
    });

    document.querySelectorAll(".dropdown-header span").forEach(arrow => {
        arrow.textContent = "▼";
    });
}

document.addEventListener("DOMContentLoaded", () => {

    const orderBtn = document.querySelector(".order-btn");


    orderBtn.addEventListener("click", () =>{ 
    const name = modalTitle.textContent;
    const price = parseFloat(modalPrice.textContent);

    const tax = price * 0.15;
    const total = price + tax;

    alert(`
    Order Summary:
    ${name}
    Price: ${price}
    Tax: ${tax}
    Total: ${total}
    `);
    });
});

//the menu toggler part 

const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("upper-menu");

// MAIN MENU
menuButton.addEventListener("click", () => {
    menu.classList.toggle("show");
});

// SUBMENUS
const subButtons = document.querySelectorAll(".with-subs > button");

subButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const submenu = btn.nextElementSibling;
        submenu.classList.toggle("open");
    });
});
