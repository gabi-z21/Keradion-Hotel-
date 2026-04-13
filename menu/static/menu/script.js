// REMOVED: const { response } = require("express"); 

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
let selectedItemName = null;
let selectedItemId = null;
let selectedItemIngredients = null;
let selectedItemPrice = null;
let tempSpecs = {};

// Initialize Modal Clicks
items.forEach((item) => {
    item.addEventListener("click", (e) => {

        selectedItemId = e.currentTarget.dataset.id;

        console.log("SELECTED ITEM ID:", selectedItemId);

        openModal(item); // keep your existing function call
    });
});

function openModal(item) {
    modal.classList.remove("hidden");
    const specsList = document.getElementById("specs-list");
    specsList.innerHTML = "";

    // Update global variables so the Save button always has current info
    selectedItemName = item.dataset.name;
    selectedItemId = item.dataset.id;

    selectedItemIngredients = item.dataset.ingredients;
    selectedItemPrice = item.dataset.price;

    modalImage.src = item.dataset.image;
    modalTitle.textContent = selectedItemName;
    modalPrice.textContent = selectedItemPrice;
    
    modalIngredients.innerHTML = "<ul class='list-disc pl-4'>" +
        selectedItemIngredients.split(",")
            .map(ing => `<li>${ing.trim()}</li>`)
            .join("") +
        "</ul>";
    
    specBox.value = "";
    resetDropdowns();


// Load temporary specs FIRST
if (tempSpecs[selectedItemName]) {
    tempSpecs[selectedItemName].forEach(specArr => {
        renderSpecPill(specArr);
    });
}


   
        }
// RENDERING FUNCTION
function renderSpecPill(specsArray) {
    const specList = document.getElementById("specs-list");
    const specPill = document.createElement("div");

    specPill.className = "flex items-center justify-between w-full gap-2 bg-gray-200 font-vibes px-3 py-1 rounded-full text-sm";

    specPill.innerHTML = `
        <span class=" text-rose-950 text-2xl">${specsArray.join(", ")}</span>
        <button class="remove-pill text-red-500 font-bold">X</button>
       
    `;

    specPill.querySelector("button").addEventListener("click", () => {
        specPill.remove();
    
        if (specList.children.length === 0) {
            document.getElementById("spec-container").classList.remove("hidden");
        }
    });

    specList.appendChild(specPill);
}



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


// Navigation logic remains the same...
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

// CSRF Utility
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== "") {
        const cookies = document.cookie.split(";");
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + "=")) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

// SAVE BUTTON LOGIC

document.getElementById("save-spec").addEventListener("click", () => {
    const textarea = document.getElementById("spec-box");
    const text = textarea.value.trim();


    if(!text) {
        alert("Please enter specifications for your order");
        return;
    }

            // AI-ready Array format
            const specsArray = text.split(",")
                .map(instr => instr.trim())
                .filter(instr => instr.length > 0);

            const csrftoken = getCookie("csrftoken");

            const data = {
                item_name: selectedItemName,
                item_ingredients: selectedItemIngredients,
                item_price: selectedItemPrice,
                specs: specsArray
            };

            fetch("/save-specs/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": csrftoken,
                },
                body: JSON.stringify(data)
            })
            .then(res => {
                document.getElementById("spec-input").classList.add("hidden");
                document.getElementById("specs-list").style.display = "block";
                if (!res.ok) throw new Error("Server error - are you logged in?");
                return res.json();
            })
            .then(response => {
       
                alert(response.message || "Saved successfully!");
                
                if (!tempSpecs[selectedItemName]) {
                    tempSpecs[selectedItemName] = [];
                }
                tempSpecs[selectedItemName].push(specsArray);

                renderSpecPill(specsArray);

                const input = document.getElementById("spec-container");
                if (input) {
                   input.classList.add("hidden");
                 }

    specBox.value = "";
            })
        });

// Close and Dropdown logic...
document.querySelector(".close").onclick = () => { modal.classList.add("hidden"); };

//place order

document.getElementById("order-placeholder").addEventListener("click", () => {
  const currentSpecs = tempSpecs[selectedItemName] || [];


    const orderData = {
        item_id: selectedItemId,
        name: selectedItemName,
        price: selectedItemPrice,
        ingredients: selectedItemIngredients,
        specs: currentSpecs,
        image: modalImage.src,

    };

    localStorage.setItem("currentOrder", JSON.stringify(orderData));

    window.location.href = "/summary/";


});

//summary check

document.addEventListener("DOMContentLoaded", () => {

    const order = localStorage.getItem("currentOrder")
    console.log("order", order);

    const raw = JSON.parse(order);
    console.log("raw", raw);

    const nameEl = document.getElementById("item-name");
    if (!nameEl) return;

    const imgEl = document.getElementById("item-image");
    const priceEl = document.getElementById("item-price");
    const specList = document.getElementById("spec-list");


    nameEl.textContent = raw.name;
    imgEl.src = raw.image;

    const basePrice = Number(raw.price);
    priceEl.textContent = basePrice;

    specList.innerHTML = "";

    raw.specs.forEach(specArr => {
        const li = document.createElement("li");

        if (Array.isArray(specArr)) {
            li.textContent = specArr.join(", ");
        } else {
            li.textContent = specArr;
        }

        specList.appendChild(li);
    });

    //pricing

    const vat = basePrice * 0.15;
    const total = basePrice + vat;

    document.getElementById("vat").textContent = vat.toFixed(2);
    document.getElementById("total-price").textContent = total.toFixed(2);
});
    
    
   

//order confirm

document.getElementById("confirm-order").addEventListener("click", () => {
    
    const order = JSON.parse(localStorage.getItem("currentOrder"));

    console.log("Placing order:", order);
if (!order || !order.item_id) {
    alert("Invalid order. Please select item again.");
    return;
}

    const data = {

        item_id: order.item_id,
        specs: order.specs,
        price: order.price,
        vat: order.vat,
        total: order.total
    };
    fetch("/place-order/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": getCookie("csrftoken"),
        },
        body: JSON.stringify(data)
    })
       
    .then(res => res.json())
    .then(response => {
        alert(response.message || "Order placed successfully!");

         if (!response.error) {
            localStorage.removeItem("currentOrder");
            window.location.href = "/";
        }
    })
    })
    .catch(err => {
        console.error(err);
        alert("Failed to place order");
    });



