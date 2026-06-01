const products = [
    {
        id:1,
        name:"Laptop",
        price:50000,
        category:"Electronics",
        image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=220&q=80"
    },
    {
        id:2,
        name:"Smartphone",
        price:20000,
        category:"Electronics",
        image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=220&q=80"
    },
    {
        id:3,
        name:"Desktop Computer",
        price:45000,
        category:"Electronics",
        image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=220&q=80"
    },
    {
        id:4,
        name:"Jeans",
        price:1200,
        category:"Clothing",
        image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=220&q=80"
    },
    {
        id:5,
        name:"Best Seller Book",
        price:800,
        category:"Books",
        image:"https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=220&q=80"
    },
    {
        id:6,
        name:"Fashion Dress",
        price:1500,
        category:"Fashion",
        image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=220&q=80"
    },
    {
        id:7,
        name:"Sports Shoes",
        price:2200,
        category:"Sports",
        image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=220&q=80"
    }
];

let selectedProduct = null;
let cart = [];

function displayProducts(list){
    const container = document.getElementById("products");
    container.innerHTML = "";

    list.forEach(product=>{
        container.innerHTML += `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="showDetails(${product.id})">
                View Details
            </button>
        </div>`;
    });
}

function showDetails(id){
    selectedProduct = products.find(p=>p.id===id);

    document.getElementById("detailName").innerText = selectedProduct.name;
    document.getElementById("detailPrice").innerText = "Price: ₹" + selectedProduct.price;

    const detailImage = document.getElementById("detailImage");
    detailImage.src = selectedProduct.image;
    detailImage.alt = selectedProduct.name;

    document.getElementById("productDetails").classList.remove("hidden");
}

function closeDetails(){
    document.getElementById("productDetails").classList.add("hidden");
}

function addToCart(){
    cart.push(selectedProduct);
    document.getElementById("cartCount").innerText = cart.length;
    alert("Added to Cart");
    closeDetails();
}

function viewCart(){
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    cart.forEach(item=>{
        cartItems.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
    });

    document.getElementById("cartSection").classList.remove("hidden");
}

function checkout(){
    alert("Order Placed Successfully!");
    cart = [];
    document.getElementById("cartItems").innerHTML = "";
    document.getElementById("cartCount").innerText = 0;
}

function toggleFeaturedImage(){
    const image = document.getElementById("featuredImage");
    const button = document.getElementById("toggleImageBtn");

    if(image.classList.contains("hidden")){
        image.classList.remove("hidden");
        button.innerText = "Hide Hero Image";
    } else {
        image.classList.add("hidden");
        button.innerText = "Show Hero Image";
    }
}

document.getElementById("categoryFilter").addEventListener("change", function(){
    let category = this.value;

    if(category === "all"){
        displayProducts(products);
    }
    else{
        let filtered = products.filter(product => product.category === category);
        displayProducts(filtered);
    }
});

displayProducts(products);