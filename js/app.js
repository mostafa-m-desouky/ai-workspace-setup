const products = [
    { id: 1, name: 'Classic Chair', category: 'Furniture', price: 89 },
    { id: 2, name: 'Ergo Lamp', category: 'Lighting', price: 54 },
    { id: 3, name: 'Nylon Backpack', category: 'Accessories', price: 72 },
    { id: 4, name: 'Oak Desk', category: 'Furniture', price: 249 },
    { id: 5, name: 'Desk Lamp', category: 'Lighting', price: 39 },
    { id: 6, name: 'Leather Wallet', category: 'Accessories', price: 48 },
    { id: 7, name: 'Modern Sofa', category: 'Furniture', price: 499 },
    { id: 8, name: 'Pendant Light', category: 'Lighting', price: 78 }
];

const categorySelect = document.getElementById('categorySelect');
const productsContainer = document.getElementById('products');

const categories = ['All', ...new Set(products.map((product) => product.category))];

categorySelect.innerHTML = categories
    .map((category) => `<option value="${category.toLowerCase()}">${category}</option>`)
    .join('');

function renderProducts() {
    const selectedCategory = categorySelect.value;

    const filteredProducts = products.filter((product) => {
        if (selectedCategory === 'all') {
            return true;
        }
        return product.category.toLowerCase() === selectedCategory;
    });

    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = '<div class="empty-state">No products found</div>';
        return;
    }

    productsContainer.innerHTML = filteredProducts
        .map(
            (product) => `
        <article class="product-card">
          <h3>${product.name}</h3>
          <div class="product-meta">${product.category}</div>
          <div class="price">$${product.price.toFixed(2)}</div>
        </article>
      `
        )
        .join('');
}

categorySelect.addEventListener('change', renderProducts);
renderProducts();
