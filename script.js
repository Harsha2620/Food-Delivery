const restaurantList = document.getElementById("restaurant-list");
const menuList = document.getElementById("menu-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total-price");

let cart = [];

displayRestaurants();

function displayRestaurants(){

restaurantList.innerHTML="";

restaurants.forEach((restaurant)=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${restaurant.image}" alt="${restaurant.name}">

<div class="card-content">

<h3>${restaurant.name}</h3>

<p>${restaurant.cuisine}</p>

<p>⭐ ${restaurant.rating}</p>

<button class="add-btn" onclick="showMenu(${restaurant.id})">

View Menu

</button>

</div>

`;

restaurantList.appendChild(card);

});

}

function showMenu(id){

const restaurant=restaurants.find(r=>r.id===id);

menuList.innerHTML="";

restaurant.menu.forEach(food=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${food.image}" alt="${food.name}">

<div class="card-content">

<h3>${food.name}</h3>

<p class="price">₹${food.price}</p>

<button class="add-btn"

onclick="addToCart('${food.name}',${food.price})">

Add To Cart

</button>

</div>

`;

menuList.appendChild(card);

});

}

function addToCart(name,price){

cart.push({

name:name,

price:price

});

updateCart();

alert(name+" Added to Cart");

}

function updateCart(){

cartItems.innerHTML="";

let total=0;

cart.forEach((item,index)=>{

total+=item.price;

const div=document.createElement("div");

div.className="cart-item";

div.innerHTML=`

<span>${item.name}</span>

<span>

₹${item.price}

<button onclick="removeItem(${index})">

❌

</button>

</span>

`;

cartItems.appendChild(div);

});

cartCount.textContent=cart.length;

totalPrice.textContent=total+40;

}

function removeItem(index){

cart.splice(index,1);

updateCart();

}

document.getElementById("checkout-btn")

.addEventListener("click",()=>{

if(cart.length===0){

alert("Your Cart is Empty!");

return;

}

alert("🎉 Order Placed Successfully!");

cart=[];

updateCart();

});