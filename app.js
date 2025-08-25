const products = [
  { id: 1, name: "Product 1", category: "Category 1", price: 600, image: "image1.jpg", desc: "Description for Product 1" },
  { id: 2, name: "Product 2", category: "Category 2", price: 400, image: "image2.jpg", desc: "Description for Product 2" },
  { id: 3, name: "Product 3", category: "Category 3", price: 250, image: "image3.jpg", desc: "Description for Product 3" },
  { id: 4, name: "Product 4", category: "Category 4", price: 250, image: "image4.jpg", desc: "Description for Product 4" },
  { id: 5, name: "Product 5", category: "Category 5", price: 150, image: "image5.jpg", desc: "Description for Product 5" },
  { id: 6, name: "Product 6", category: "Category 6", price: 520, image: "image6.jpg", desc: "Description for Product 6" },
  { id: 7, name: "Product 7", category: "Category 7", price: 300, image: "image7.jpg", desc: "Description for Product 7" }
];

// Load cart and wishlist from localStorage on page load
const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
const storedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

const cart = storedCart;
const wishlist = storedWishlist;

const cartList = document.getElementById("cart-list");
const wishlistContainer = document.getElementById("wishlist-container");
const productContainer = document.getElementById("product-container");

products.forEach(product => {
  const itemHolder = document.createElement("div");
  itemHolder.classList.add("display-item-holder");

  const nameDiv = document.createElement("div");
  nameDiv.classList.add("display-item-name");
  nameDiv.textContent = product.name;

  const imageDiv = document.createElement("div");
  imageDiv.classList.add("display-item-image");
  imageDiv.innerHTML = `<img src="assets/shop/plant-categories/empty_plant.png" alt="${product.name}" alt="${product.name}">`;

  const categoryDiv = document.createElement("div");
  categoryDiv.classList.add("display-item-category");
  categoryDiv.textContent = product.category;

  const priceDiv = document.createElement("div");
  priceDiv.classList.add("display-item-price");
  priceDiv.textContent = `₹ ${product.price}`;

  const optsHolder = document.createElement("div");
  optsHolder.classList.add("opts");

  const addToCartBtn = document.createElement("div");
  addToCartBtn.classList.add("add-to-cart");
  addToCartBtn.innerHTML = `<i class="fa-solid fa-cart-arrow-down"></i>`;

  addToCartBtn.addEventListener("click", () => {
      addToCart(product);
      updateCart();
  });

  const addToWishlistBtn = document.createElement("div");
  addToWishlistBtn.classList.add("add-to-wishlist");
  addToWishlistBtn.innerHTML = `<i class="fa-solid fa-heart-circle-plus"></i>`;

  addToWishlistBtn.addEventListener("click", () => {
      addToWishlist(product);
      updateWishlist();
  });

  optsHolder.appendChild(addToCartBtn);
  optsHolder.appendChild(addToWishlistBtn);

  itemHolder.appendChild(nameDiv);
  itemHolder.appendChild(imageDiv);
  itemHolder.appendChild(categoryDiv);
  itemHolder.appendChild(priceDiv);
  itemHolder.appendChild(optsHolder);

  productContainer.appendChild(itemHolder);

  const areaAfterHeading = document.getElementById("area-after-heading");

  const detailsDiv = document.createElement("div");
  detailsDiv.classList.add("display-item-details");
  detailsDiv.style.display = "none";

  const detailsCloseBtn = document.createElement("i");
  detailsCloseBtn.classList.add("close-button", "fa-solid", "fa-circle-xmark");
  detailsCloseBtn.addEventListener("click", () => {
      detailsDiv.style.display = "none";
  });

  const detailsNameDiv = document.createElement("div");
  detailsNameDiv.classList.add("display-item-details-name");
  detailsNameDiv.textContent = product.name;

  const detailsCategoryDiv = document.createElement("div");
  detailsCategoryDiv.classList.add("display-item-details-category");
  detailsCategoryDiv.textContent = product.category;

  const detailsDescriptionDiv = document.createElement("div");
  detailsDescriptionDiv.classList.add("display-item-details-description");
  detailsDescriptionDiv.textContent = product.desc;

  const detailsImageDiv = document.createElement("div");
  detailsImageDiv.classList.add("display-item-details-image");
  detailsImageDiv.innerHTML = `<img src="${product.image}" alt="${product.name}">`;

  detailsDiv.appendChild(detailsCloseBtn);
  detailsDiv.appendChild(detailsNameDiv);
  detailsDiv.appendChild(detailsCategoryDiv);
  detailsDiv.appendChild(detailsDescriptionDiv);
  detailsDiv.appendChild(detailsImageDiv);

  nameDiv.addEventListener("click", () => {
      detailsDiv.style.display = "flex";
  });

  areaAfterHeading.appendChild(detailsDiv);
});

function addToCart(product) {
  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
      existingItem.quantity++;
  } else {
      cart.push({ ...product, quantity: 1 });
  }

  console.log(`${product.name} added to cart!`);
  console.log("Cart:", cart);
}

function updateCart() {
  cartList.innerHTML = "";

  cart.forEach(item => {
      const cartItemHolder = document.createElement("div");
      cartItemHolder.classList.add("cart-item-holder");

      // const itemImageDiv = document.createElement("div");
      // console.log("image added");
      // itemImageDiv.classList.add("cart-item-image");
      // itemImageDiv.innerHTML = `<img src="assets/shop/plant-categories/empty_plant.png" alt="${item.name}">`;

      const itemNameDiv = document.createElement("div");
      itemNameDiv.classList.add("cart-item-name");
      itemNameDiv.textContent = item.name;

      const quantityIncreaseDiv = document.createElement("i");
      quantityIncreaseDiv.classList.add("quantity-increase", "fa-solid", "fa-circle-plus");
      quantityIncreaseDiv.addEventListener("click", () => increaseQuantity(item));

      const quantityDiv = document.createElement("div");
      quantityDiv.classList.add("quantity");
      quantityDiv.textContent = item.quantity;

      const quantityDecreaseDiv = document.createElement("i");
      quantityDecreaseDiv.classList.add("quantity-decrease", "fa-solid", "fa-circle-minus");
      quantityDecreaseDiv.addEventListener("click", () => decreaseQuantity(item));

      // cartItemHolder.appendChild(itemImageDiv);
      cartItemHolder.appendChild(itemNameDiv);
      cartItemHolder.appendChild(quantityIncreaseDiv);
      cartItemHolder.appendChild(quantityDiv);
      cartItemHolder.appendChild(quantityDecreaseDiv);

      cartList.appendChild(cartItemHolder);
  });

  localStorage.setItem('cart', JSON.stringify(cart));
}

function increaseQuantity(item) {
  item.quantity++;
  updateCart();
}

function decreaseQuantity(item) {
  if (item.quantity > 1) {
      item.quantity--;
  } else {
      const itemIndex = cart.findIndex(cartItem => cartItem.id === item.id);
      cart.splice(itemIndex, 1);
  }

  updateCart();
}

function addToWishlist(product) {
  if (!wishlist.some(item => item.id === product.id)) {
      wishlist.push({ ...product });
      console.log(`${product.name} added to wishlist!`);
      console.log("Wishlist:", wishlist);
  } else {
      console.log(`${product.name} is already in the wishlist!`);
  }

  localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function updateWishlist() {
  wishlistContainer.innerHTML = "";

  wishlist.forEach(item => {
      const wishlistItemHolder = document.createElement("div");
      wishlistItemHolder.classList.add("wishlist-item-holder");

      const itemNameDiv = document.createElement("div");
      itemNameDiv.classList.add("wishlist-item-name");
      itemNameDiv.textContent = item.name;

      const removeFromWishlistBtn = document.createElement("i");
      removeFromWishlistBtn.classList.add("remove-from-wishlist", "fa-solid", "fa-heart-circle-minus");
      removeFromWishlistBtn.addEventListener("click", () => removeFromWishlist(item));

      wishlistItemHolder.appendChild(itemNameDiv);
      wishlistItemHolder.appendChild(removeFromWishlistBtn);

      wishlistContainer.appendChild(wishlistItemHolder);
  });

  localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function removeFromWishlist(item) {
  const itemIndex = wishlist.findIndex(wishlistItem => wishlistItem.id === item.id);
  wishlist.splice(itemIndex, 1);
  console.log(`${item.name} removed from wishlist!`);
  updateWishlist();
}

// Initial rendering of cart and wishlist
updateCart();
updateWishlist();
