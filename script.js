const products = [
  { id: 1, name: "Tie-Dye Lounge Set", price: 150, img: "assets/product-1.jpg" },
  { id: 2, name: "Sunburst Tracksuit", price: 150, img: "assets/product-2.jpg" },
  { id: 3, name: "Retro Red Streetwear", price: 150, img: "assets/product-3.jpg" },
  { id: 4, name: "Urban Sportwear Combo", price: 150, img: "assets/product-4.jpg" },
  { id: 5, name: "Oversized Knit & Coat", price: 150, img: "assets/product-5.jpg" },
  { id: 6, name: "Chic Monochrome Blazer", price: 150, img: "assets/product-6.jpg" }
];

let selected = [];

const grid = document.querySelector(".product-grid");
const selectedList = document.getElementById("selected-products");
const progress = document.querySelector(".fill");
const progressText = document.getElementById("progress-count");
const discountText = document.getElementById("discount");
const subtotalText = document.getElementById("subtotal");
const addToCartBtn = document.getElementById("add-to-cart");

function renderProducts() {
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>$${p.price}</p>
      <button id="btn-${p.id}">Add to Bundle</button>
    `;
    grid.appendChild(card);

    document.getElementById(`btn-${p.id}`).addEventListener("click", () => toggleProduct(p));
  });
}

function toggleProduct(product) {
  const index = selected.findIndex(p => p.id === product.id);
  if (index >= 0) {
    selected.splice(index, 1);
  } else {
    selected.push(product);
  }
  updateUI();
}

function updateUI() {
  progressText.textContent = `${selected.length}/3 selected`;
  progress.style.width = `${(selected.length / 3) * 100}%`;


  selectedList.innerHTML = "";
  selected.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.name} - $${p.price}`;
    selectedList.appendChild(li);
  });


  products.forEach(p => {
    const btn = document.getElementById(`btn-${p.id}`);
    btn.classList.toggle("active", selected.some(s => s.id === p.id));
    btn.textContent = selected.some(s => s.id === p.id) ? "Added ✓" : "Add to Bundle";
  });


  const total = selected.reduce((acc, p) => acc + p.price, 0);
  const discount = selected.length >= 3 ? 0.3 : 0;
  const finalTotal = total - total * discount;

  discountText.textContent = `${discount * 100}%`;
  subtotalText.textContent = finalTotal.toFixed(2);


  addToCartBtn.disabled = selected.length < 3;
}

addToCartBtn.addEventListener("click", () => {
  console.log("Bundle Selected:", selected);
  alert("Bundle added to cart! (simulated)");
});

renderProducts();
