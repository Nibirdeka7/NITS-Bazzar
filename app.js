async function fetchAndRenderProducts() {
  const productsContainer = document.getElementById("products");

  try {
    const response = await fetch("https://dev-wing-bootcamp-2026.vercel.app/products");
    if (!response.ok) throw new Error("Failed to fetch");

    const products = await response.json();
    productsContainer.innerHTML = ""; 

    if (products.length === 0) {
      productsContainer.innerHTML =
        "<p>No products listed yet. Be the first!</p>";
      return;
    }

    

    products.forEach((i) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
                <img src="${i.image}" alt="${i.name}" loading="lazy">
                <div class="card-info">
                    <span class="category-tag">${i.category}</span>
                    <h3>${i.name}</h3>
                    <span class="price">₹${Number(i.price).toLocaleString()}</span>
                    <a href="https://wa.me/91${i.contact}" target="_blank" class="contact-link">
                        Chat on WhatsApp
                    </a>
                </div>
            `;
      productsContainer.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    productsContainer.innerHTML = `<p style="color:red">Failed to load products. Is the server running?</p>`;
  }
}

document.addEventListener("DOMContentLoaded", fetchAndRenderProducts);
