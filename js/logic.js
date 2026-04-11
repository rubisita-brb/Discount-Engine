function calculateDiscount() {

    let purchaseAmount = Number(document.getElementById("purchaseAmount").value);
    let hasCoupon = document.getElementById("hasCoupon").value === "true";

    let discount = purchaseAmount > 100 
        ? 0.20 
        : purchaseAmount > 50 
            ? 0.10 
            : 0;

    if (hasCoupon) {
        discount += 0.05;
    }

    let finalPrice = purchaseAmount - (purchaseAmount * discount);

    document.getElementById("result").textContent = "Final Price: $" + finalPrice.toFixed(2);
}