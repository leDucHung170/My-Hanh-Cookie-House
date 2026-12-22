const orderModal = document.getElementById("orderModal");
const orderBtn = document.getElementById("order-btn");
const closeOrder = document.getElementById("closeOrder");
const cookieForm = document.getElementById("cookieForm");
const scriptURL =
  "https://script.google.com/macros/s/AKfycbyUSZirkGakRj26TgWIxF1l_foQJbHCIGPzBgjRbpNpEz6iZ1oH8_6G6ekvEJJxE7gz4A/exec";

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
        note: document.getElementById("note").value
    };

    const formData = new URLSearchParams(order);
    
    try {
        console.log("Order data:", order);
        console.log("Form data:", [...formData.entries()]);
        await fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            body: formData
        });

        alert(
            `Thank you for your order, ${customer.value}!`
        );
        cookieForm.reset();
    } catch (error) {
        console.error(error);
        alert("Something went wrong!")
    };
});