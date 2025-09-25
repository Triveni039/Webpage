document.addEventListener("DOMContentLoaded", function () {
    document.querySelector("#addcart").addEventListener("click", function () {
        const selected = [];
        let amount = 0;

        document.querySelectorAll(".fruits").forEach(function (checkbox) {
            if (checkbox.checked) {
                selected.push(checkbox.value);
                const price = parseInt(checkbox.getAttribute("data-price"));
                amount += price;
            }
        });

        const result = document.querySelector("#result");
        if (selected.length === 0) {
            result.textContent = "No fruits selected.";
        } else {
            result.innerHTML = `
                Fruits in cart: ${selected.join(", ")}<br>
                <strong>Total Bill: ₹${amount}</strong>
            `;
        }
    });

    // 🔥 FIXED: This was placed inside above function before (wrong)
    document.querySelector("#clearcart").addEventListener("click", function () {
        document.querySelectorAll(".fruits").forEach(function (checkbox) {
            checkbox.checked = false;
        });

        document.querySelector("#result").textContent = "Cart is cleared.";
    });
});
