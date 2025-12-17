let orderList = [];

function addToOrder(product, price) {
  orderList.push(`${product} - ₹${price}`);
  document.getElementById("orderDetails").value = orderList.join("\n");
}

document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());

  // Example: log order data (replace with EmailJS or backend API)
  console.log("Order submitted:", data);

  alert("✅ Order submitted successfully! Trader will receive your order via email.");
});
