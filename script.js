const orderModal = document.getElementById("orderModal");
const orderBtn = document.getElementById("order-btn");
const closeOrder = document.getElementById("closeOrder");
const cookieForm = document.getElementById("cookieForm");
const scriptURL =
  "https://script.google.com/macros/s/AKfycbyf4LQbiSMbhs9JFN96zefx6cG8j5ROURmKPH1K-4b9QVyWdVIw71_AcQ8KuvgRO50TUg/exec";
const confirmationModal = document.getElementById("confirmationModal");
const receiptModal = document.getElementById("receiptModal");
const fillingOptions = document.getElementById("filling-options");

const backToShop = document.getElementById("continueShopping");
const viewReceipt = document.getElementById("viewReceipt");
const closeReceipt = document.getElementById("closeReceipt");
const ContinueShopping = document.getElementById("continueShoppingBtn");
let currentOrder = null;
// Price
const prices = {
    flavor: {
        "Classic": 20000,
        "Red Velvet Oreo": 20000,
        "S'mores": 20000,
    },
    topping: {
        "Marshmallow": 500,
        "Oreo": 1500,
        "Pretzel": 1000,
        "Almonds": 2000,
        "Cashews": 2000,
        "Kit Kat": 8000,
        "White Chocolate Chip": 2000,
        "White Chocolate Drizzle": 3000,
        "Dark Chocolate Chip": 2000,
        "Dark Chocolate Drizzle": 3000,
        "Dried Cranberries": 3000,
        "Dried Orange": 3000,
        "Cadbury Dairy Milk": 4000
    },
    filling: {
        "Cream Cheese": 8000,
        "Marshmallow": 1000,
        "Chocolate": 6000
    }
}
// Function
function calculateTotal() {
    const flavor = document.querySelector(
        'input[name="flavor"]:checked'
    );
    const filling = document.querySelector(
        'input[name="filling"]:checked'
    );
    const toppings = document.querySelectorAll(
        'input[name="topping"]:checked'
    );

    let total = 0;
    if (flavor) {
        total += prices.flavor[flavor.value] || 0;
    }
    if (filling) {
        total += prices.filling[filling.value] || 0;
    }

    toppings.forEach(topping => {
        total += prices.topping[topping.value] || 0;
    });

    document.getElementById("orderTotal").textContent = total.toLocaleString("vi-VN") + " VND";
    return total;
}
//   Event Listener
orderBtn.addEventListener("click", () => {
    orderModal.classList.add("active")
})
closeOrder.addEventListener("click", () => {
    orderModal.classList.remove("active")
})

orderModal.addEventListener("click", (event) => {
    if (event.target === orderModal) {
        orderModal.classList.remove("active");
    }
})
backToShop.addEventListener("click", () => {
    confirmationModal.classList.remove("active");
})
viewReceipt.addEventListener("click", () => {
    if (!currentOrder) return;

    document.getElementById("receiptCustomer").textContent = currentOrder.customer;
    document.getElementById("receiptFlavor").textContent = currentOrder.flavor;
    document.getElementById("receiptTopping").textContent = currentOrder.topping || "None";
    document.getElementById("receiptFilling").textContent = currentOrder.filling;
    document.getElementById("receiptNote").textContent = currentOrder.note ||"None";
    document.getElementById("receiptTotal").textContent =
    currentOrder.total.toLocaleString("vi-VN") + " VND";
    confirmationModal.classList.remove("active");
    receiptModal.classList.add("active");
})
closeReceipt.addEventListener("click", () => {
    receiptModal.classList.remove("active");
})
ContinueShopping.addEventListener("click", () => {
    receiptModal.classList.remove("active");
})
    // Filling Options
fillingOptions.addEventListener("change", (e) => {
    if (e.target.name !== "filling") return;

    const checkboxes = fillingOptions.querySelectorAll(
        'input[name="filling"]'
    );

    if (e.target.checked) {
        checkboxes.forEach((checkbox) => {
            if (checkbox !== e.target) {
                checkbox.checked = false;
            }
        })
    }
})
cookieForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const customer = document.getElementById("name");

    const flavor = document.querySelector(
        'input[name="flavor"]:checked'
    );

    const filling = document.querySelector(
        'input[name="filling"]:checked'
    )
    const selectedFilling = filling ? filling.value : "None";

    const toppings = Array.from(
        document.querySelectorAll(
            'input[name="topping"]:checked'
        )
    ).map(input => input.value);

    if (!flavor) {
        alert("Please select your flavor!");
        return;
    }

    const order = {
        customer: document.getElementById("name").value,
        flavor: flavor.value,
        topping: toppings.join(", "),
        filling: selectedFilling,
        note: document.getElementById("note").value,
        total: calculateTotal()
    };
    currentOrder = order;
    const formData = new URLSearchParams(order);
    try {
        console.log("Order data:", order);
        console.log("Form data:", [...formData.entries()]);
        await fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            body: formData
        });

        cookieForm.reset();
        orderModal.classList.remove("active");
        confirmationModal.classList.add("active");
        console.log("Confirmation modal opened")
    } catch (error) {
        console.error(error);
        alert("Something went wrong!")
    };
});
cookieForm.addEventListener("change", (e) => {
    if (e.target.matches(
        'input[name="flavor"], input[name="topping"], input[name="filling"]'
    )) {
        calculateTotal()
    }
})