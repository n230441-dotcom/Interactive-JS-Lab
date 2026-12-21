// MODULE 1: VARIABLES AND SCOPE
const canteenName ="Campus Canteen";
const gstRate =5;
let cart = [];
var foodName = "Biryani";
function exploreVariables() {
    console.log("var:", foodName);
    let price = 150;
    const quantity = 2;
    console.log("let:", price);
    console.log("const:", quantity);
    // Global scope
    console.log("Global:", canteenName);
    // Function scope
    function bill() {
        let total = 500;
        console.log("Function Scope:", total);
    }
    bill();
    // Block scope
    if (true) {
        let discount = 50;
        console.log("Block Scope:", discount);
    }
    // Lexical scope
    function outer() {
        let amount = 200;
        function inner() {
            console.log("Lexical Scope:", amount);
        }
        inner();
    }
    outer();
}
//FUNCTIONS
//Function Declaration
function functionDeclaration() {
    function calculateTotal(price, quantity) {
        return price * quantity;
    }
    console.log(calculateTotal(100, 2));
}
// Function Expression
function functionExpression() {
    const calculateGST = function(amount) {
        return amount * 0.05;
    };
    console.log(calculateGST(500));
}
// Arrow Function
function arrowFunction() {
    const calculateDiscount = amount => amount * 0.10;
    console.log(calculateDiscount(500));
}
// Anonymous Function
function anonymousFunction() {
    document.getElementById("triggerResult").innerText =
        "Anonymous function executed!";
}
// IIFE
function runIIFE() {
    (function() {
        console.log("Canteen Application Initialized");
    })();
}
//EVENTS
// Mouse Events
const mouseBtn = document.getElementById("mouseBtn");
mouseBtn.addEventListener("mouseover", function() {
    document.getElementById("mouseResult").innerText =
        "Mouse is over the button";
});
mouseBtn.addEventListener("mouseout", function() {
    document.getElementById("mouseResult").innerText =
        "Mouse left the button";
});
mouseBtn.addEventListener("click", function() {
    alert("Mouse button clicked");
});
mouseBtn.addEventListener("dblclick", function() {
    console.log("Double clicked");
});
// Keyboard Events
document.addEventListener("keydown", function(event) {
    document.getElementById("keyResult").innerText =
        "Key pressed: " + event.key;
});
// Input Event
document.getElementById("search")
.addEventListener("input", function() {
    document.getElementById("searchResult").innerText =
        "You typed: " + this.value;
});
// Focus and Blur Events
const customer = document.getElementById("customer");
customer.addEventListener("focus", function() {
    this.style.backgroundColor = "lightyellow";
});
customer.addEventListener("blur", function() {
    this.style.backgroundColor = "white";
    document.getElementById("formResult").innerText =
        "Input completed";
});
//EVENT TRIGGERS
// Inline event
function inlineEvent() {
    alert("Inline Event Executed");
}
// DOM Event Property
document.getElementById("domBtn").onclick = function() {
    console.log("DOM Event Property Executed");
};
// addEventListener
function showMessage() {
    document.getElementById("triggerResult").innerText =
        "Event Listener Working";
}
const listenerBtn = document.getElementById("listenerBtn");
listenerBtn.addEventListener("click", showMessage);
// removeEventListener
document.getElementById("removeBtn").onclick = function() {
    listenerBtn.removeEventListener("click", showMessage);
    alert("Event Listener Removed");
};
// Programmatically trigger click
document.getElementById("autoBtn").onclick = function() {
    document.querySelector(".addBtn").click();
};
// Custom Event
document.getElementById("customBtn").onclick = function() {
    const myEvent = new CustomEvent("cartUpdated");
    document.dispatchEvent(myEvent);
};
document.addEventListener("cartUpdated", function() {
    document.getElementById("triggerResult").innerText =
        "Custom Event: Cart Updated";
});
//POPUP BOXES
function showAlert() {
    alert("Welcome to Campus Canteen!");
}
function showConfirm() {
    let result = confirm("Do you want to place the order?");
    if (result) {
        alert("Order Confirmed");
    } else {
        alert("Order Cancelled");
    }
}
function showPrompt() {
    let name = prompt("Enter your name:");
    if (name !== null) {
        document.getElementById("popupResult").innerText =
            "Welcome " + name;
    }
}
//SHOPPING CART
// Add items to cart
document.querySelectorAll(".addBtn").forEach(function(button) {
    button.addEventListener("click", function() {
        let name = this.dataset.name;
        let price = Number(this.dataset.price);
        let item = cart.find(food => food.name === name);
        if (item) {
            item.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }
        displayCart();
    });
});
// Display cart
function displayCart() {
    let cartHTML = "";
    let total = 0;
    cart.forEach(function(item, index) {
        let subtotal = item.price * item.quantity;
        total += subtotal;
        cartHTML += `
            <p>
                ${item.name} -
                ₹${item.price} × ${item.quantity}
                = ₹${subtotal}
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;
    });
    document.getElementById("cart").innerHTML = cartHTML;
    calculateBill(total);
}
// Change quantity
function changeQuantity(index, value) {
    cart[index].quantity += value;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    displayCart();
}
// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}
// Calculate bill
function calculateBill(total) {
    // Function Expression
    const calculateGST = function(amount) {
        return amount * gstRate / 100;
    };
    // Arrow Function
    const calculateDiscount = amount => amount * 0.10;
    let gst = calculateGST(total);
    let discount = calculateDiscount(total);
    let finalAmount = total + gst - discount;
    document.getElementById("total").innerText =
        "Total: ₹" + total.toFixed(2);
    document.getElementById("gst").innerText =
        "GST: ₹" + gst.toFixed(2);
    document.getElementById("discount").innerText =
        "Discount: ₹" + discount.toFixed(2);
    document.getElementById("final").innerText =
        "Final Bill: ₹" + finalAmount.toFixed(2);
}
// Place Order
function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food items first");
        return;
    }
    let confirmOrder = confirm("Do you want to place the order?");
    if (confirmOrder) {
        let name = prompt("Enter your name:");
        if (name === null || name.trim() === "") {
            alert("Please enter your name");
            return;
        }
        alert("Thank you " + name +
              "! Your order placed successfully.");
        cart = [];
        displayCart();
    } else {
        alert("Order Cancelled");
    }
}

// IIFE: Initialize application
(function() {
    console.log("Campus Canteen Application Started");
})();