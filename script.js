let products = [
{
name:"Headphones",
price:50,
image:"https://images.unsplash.com/photo-1518441902110-38c6c90bcd1b"
},
{
name:"Shoes",
price:80,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},
{
name:"Watch",
price:120,
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
},
{
name:"Laptop",
price:900,
image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"

},
{
name:"Phone",
price:600,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
}
];

let cart = 0;

function displayProducts(){

let container = document.getElementById("product-list");

products.forEach((product,index)=>{

let card = `
<div class="card">

<img src="${product.image}">

<h3>${product.name}</h3>

<p>$${product.price}</p>

<button onclick="addToCart()">Add to Cart</button>

</div>
`;

container.innerHTML += card;

});

}

function addToCart(){

cart++;

document.getElementById("cart-count").innerText = cart;

}

displayProducts();