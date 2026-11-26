const products = [
  { name: "Sports Boot", price: 400, image: "image1.jpg" },
  { name: "Sports Boot", price: 400, image: "image2.jpg" },
  { name: "Sports Boot", price: 400, image: "image3.jpg" },
  { name: "Sports Boot", price: 400, image: "image4.jpg" },
  { name: "Sports Boot", price: 400, image: "image5.jpg" },
  { name: "Sports Boot", price: 400, image: "image6.jpg" },
  { name: "Sports Boot", price: 400, image: "image7.jpg" },
  { name: "Sports Boot", price: 400, image: "image8.jpg" },
  { name: "Sports Boot", price: 400, image: "image9.jpg" }
];

const productsPerPage = 3;
let currentPage = 1;
const totalPages = Math.ceil(products.length / productsPerPage);

function displayProducts(page) {
  const container = document.getElementById('product-container');
  container.innerHTML = "";

  const start = (page - 1) * productsPerPage;
  const end = start + productsPerPage;
  const paginatedProducts = products.slice(start, end);

  paginatedProducts.forEach(product => {
    const productElement = document.createElement('div');
    productElement.innerHTML = `
      <img src="${product.image}" alt="${product.name}" width="100">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
    `;
    container.appendChild(productElement);
  });
}

document.getElementById('prev').addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    displayProducts(currentPage);
  }
});

document.getElementById('next').addEventListener('click', () => {
  if (currentPage < totalPages) {
    currentPage++;
    displayProducts(currentPage);
  }
});

document.querySelectorAll('.page-number').forEach(button => {
  button.addEventListener('click', () => {
    currentPage = Number(button.textContent);
    displayProducts(currentPage);
  });
});

// Initial display
displayProducts(currentPage);


