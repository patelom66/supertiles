// supertiles.js

document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.endsWith("receipt.html")) {
    populateReceipt();
    setupDownloadButton();
  }
});

// Product rates
const PRODUCT_RATES = {
  "Zig-Zag Paver Block": 32,
  "Square Block": 35,
  "Rectangular Block": 30,
  "I-Paver Block": 39,
  "Curved 2 Side Block": 45,
  "Curved 3 Side Block": 52,
  "Kerb Stone 12/12/3": 35,
  "Kerb Stone 15/12/6": 49,
  "Kerb Stone 18/12/4": 89
};

function populateReceipt() {
  const params = new URLSearchParams(window.location.search);

  const name = params.get("name") || "";
  const email = params.get("email") || "";
  const product = params.get("product") || "";
  const quantity = parseFloat(params.get("quantity")) || 0;
  const notes = params.get("notes") || "";

  let rate = PRODUCT_RATES[product] || 0;

  const subtotal = quantity * rate;
  const gstAmount = subtotal * 0.18;
  const delivery = subtotal > 0 ? 10 : 0;
  const grandTotal = subtotal + gstAmount + delivery;

  const now = new Date();
  const invoiceNo =
    "STI-" +
    now.getFullYear().toString().slice(-2) +
    (now.getMonth() + 1).toString().padStart(2, "0") +
    now.getDate().toString().padStart(2, "0") +
    "-" +
    now.getHours().toString().padStart(2, "0") +
    now.getMinutes().toString().padStart(2, "0");

  setText("invoiceNumber", invoiceNo);
  setText("invoiceDate", now.toLocaleDateString());

  setText("customerName", name);
  setText("customerEmail", email);
  document.getElementById("customerNotes").textContent = notes || "—";

  setText("productName", product || "—");
  setText("productRate", rate.toFixed(2));
  setText("productQty", quantity.toString());
  setText("productSubtotal", subtotal.toFixed(2));

  setText("summarySubtotal", subtotal.toFixed(2));
  setText("summaryGST", gstAmount.toFixed(2));
  setText("summaryDelivery", delivery.toFixed(2));
  setText("summaryTotal", grandTotal.toFixed(2));
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setupDownloadButton() {
  const btn = document.getElementById("downloadPdfBtn");
  if (!btn) return;

btn.addEventListener("click", () => {
    window.print();
});
}