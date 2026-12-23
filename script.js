const orderModal = document.getElementById("orderModal");
const orderBtn = document.getElementById("order-btn");
const closeOrder = document.getElementById("closeOrder");
const cookieForm = document.getElementById("cookieForm");
const scriptURL =
  "https://script.google.com/macros/s/AKfycbyUSZirkGakRj26TgWIxF1l_foQJbHCIGPzBgjRbpNpEz6iZ1oH8_6G6ekvEJJxE7gz4A/exec";
const confirmationModal = document.getElementById("confirmationModal");
const receiptModal = document.getElementById("receiptModal");

const backToShop = document.getElementById("continueShopping");
const viewReceipt = document.getElementById("viewReceipt");
const closeReceipt = document.getElementById("closeReceipt");
const ContinueShopping = document.getElementById("continueShoppingBtn");
let currentOrder = null;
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

    confirmationModal.classList.remove("active");
    receiptModal.classList.add("active");
})
closeReceipt.addEventListener("click", () => {
    receiptModal.classList.remove("active");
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

    const toppings = Array.from(
        document.querySelectorAll(
            'input[name="topping"]:checked'
        )
    ).map(input => input.value);

    if (!flavor || !filling) {
        alert("Please select your flavor and stuffed filling!");
        return;
    }

    const order = {
        customer: document.getElementById("name").value,
        flavor: flavor.value,
        topping: toppings.join(", "),
        filling: filling.value,
        note: document.getElementById("note").value,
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