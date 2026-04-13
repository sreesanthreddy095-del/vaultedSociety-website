const products = [

    // ================= WATCHES =================
    {id:1,name:"Patek Philippe – Grand Complications",price:6500000,category:"watch",rating:5.0,badge:"Holy Grail",story:"Hand-finished masterpiece made for elite collectors.",image:"Patek Philippe – Grand Complications.jpg"},
    {id:2,name:"Audemars Piguet – Royal Oak Perpetual Calendar",price:13500000,category:"watch",rating:4.9,badge:"Iconic",story:"Legendary Royal Oak with perpetual calendar prestige.",image:"Audemars Piguet – Royal Oak Perpetual Calendar.jpg"},
    {id:3,name:"Vacheron Constantin – Overseas Tourbillon",price:16500000,category:"watch",rating:4.9,badge:"Collector Choice",story:"Travel elegance combined with haute horology.",image:"Vacheron Constantin – Overseas Tourbillon.jpg"},
    {id:4,name:"Richard Mille – RM 11-03",price:95000000,category:"watch",rating:5.0,badge:"Celebrity Favorite",story:"Formula-1 inspired billionaire lifestyle watch.",image:"Richard Mille – RM 11 03.jpg"},
    {id:5,name:"A. Lange & Söhne – Datograph",price:6000000,category:"watch",rating:4.9,badge:"Watchmaker Favorite",story:"German precision chronograph loved by experts.",image:"A. Lange & Söhne – Datograph.jpg"},
    {id:6,name:"Breguet – Classique Tourbillon",price:13500000,category:"watch",rating:4.8,badge:"Historical",story:"From the inventor of the tourbillon itself.",image:"Breguet – Classique Tourbillon.jpg"},
    {id:7,name:"Jaeger-LeCoultre – Reverso Hybris Mechanica",price:45000000,category:"watch",rating:5.0,badge:"Engineering Marvel",story:"One of the most complicated watches ever built.",image:"Jaeger-LeCoultre – Reverso Hybris Mechanica.jpg"},
    {id:8,name:"F.P. Journe – Chronomètre Bleu",price:13000000,category:"watch",rating:4.9,badge:"Cult Favorite",story:"Minimal design but massive collector demand.",image:"F.P. Journe – Chronomètre Bleu.jpg"},
    {id:9,name:"Blancpain – Villeret Quantième Complet",price:2200000,category:"watch",rating:4.7,badge:"Elegant",story:"Classic dress watch with full calendar complication.",image:"Blancpain – Villeret Quantième Complet.jpg"},
    {id:10,name:"Girard-Perregaux – Laureato Absolute",price:1800000,category:"watch",rating:4.6,badge:"Trending",story:"Modern sporty luxury alternative design.",image:"Girard-Perregaux – Laureato Absolute.jpg"},
    {id:11,name:"Ulysse Nardin – Freak",price:6000000,category:"watch",rating:4.8,badge:"Revolutionary",story:"No hands, no dial — movement shows the time.",image:"Ulysse Nardin – Freak.jpg"},
    {id:12,name:"Piaget – Altiplano Ultimate Concept",price:3200000,category:"watch",rating:4.7,badge:"Record Holder",story:"Ultra-thin engineering breakthrough watch.",image:"Piaget – Altiplano Ultimate Concept.jpg"},
    {id:13,name:"Rolex – Day-Date (President)",price:10000000,category:"watch",rating:4.9,badge:"Best Seller",story:"The watch of presidents and CEOs worldwide.",image:"Rolex – Day-Date (President).jpg"},
    {id:14,name:"Cartier – Santos Tank Louis",price:1500000,category:"watch",rating:4.6,badge:"Timeless",story:"Square design that defined luxury fashion watches.",image:"Cartier – Santos Tank Louis.jpg"},
    {id:15,name:"Omega – Speedmaster Moonwatch Canopus Gold",price:1700000,category:"watch",rating:4.8,badge:"Moonwatch",story:"Descendant of the first watch worn on the moon.",image:"Omega – Speedmaster Moonwatch Canopus Gold.jpg"},

    // ================= SNEAKERS =================
    {id:16,name:"Nike MAG Back to the Future",price:14241770,category:"sneaker",rating:5.0,badge:"Legendary",story:"Self-lacing movie sneaker and ultimate collector grail.",image:"Nike – Air Mag (Back to the Future).jpg"},
    {id:17,name:"Nike SB Dunk Low Paris",price:6724937,category:"sneaker",rating:4.9,badge:"Rare",story:"Extremely limited Paris exclusive artwork sneaker.",image:"Nike – SB Dunk Low “Paris”.jpg"},
    {id:18,name:"Dior x Air Jordan 1 High OG",price:1999847,category:"sneaker",rating:4.9,badge:"Luxury Collab",story:"High fashion meets basketball heritage icon.",image:"Dior – Air Jordan 1 High OG.jpg"},
    {id:19,name:"Louis Vuitton x Nike Air Force 1",price:2533001,category:"sneaker",rating:5.0,badge:"Designer",story:"Virgil Abloh luxury streetwear masterpiece.",image:"Louis Vuitton – Nike Air Force 1 (Virgil Abloh).jpg"},
    {id:20,name:"Adidas Yeezy Boost 750",price:264176,category:"sneaker",rating:4.7,badge:"Classic Yeezy",story:"Kanye West's first revolutionary Adidas sneaker.",image:"Adidas – Yeezy Boost 750 OG.jpg"},
    {id:21,name:"Adidas Yeezy Boost 350 Turtle Dove",price:55425,category:"sneaker",rating:4.6,badge:"OG",story:"The sneaker that started the Yeezy hype culture.",image:"Adidas – Yeezy Boost 350 Turtle Dove.jpg"},
    {id:22,name:"Balenciaga Triple S Clear Sole",price:164918,category:"sneaker",rating:4.5,badge:"Chunky Trend",story:"Oversized sneaker that changed fashion era.",image:"Balenciaga – Triple S Clear Sole.jpg"},
    {id:23,name:"Balenciaga Track LED",price:158999,category:"sneaker",rating:4.5,badge:"Futuristic",story:"Luxury sneaker with LED sole technology.",image:"Balenciaga – Track Trainer LED.jpg"},
    {id:24,name:"Gucci Rhyton Logo",price:28999,category:"sneaker",rating:4.4,badge:"Fashion",story:"Minimal luxury streetwear everyday sneaker.",image:"Gucci – Rhyton Vintage Logo.jpg"},
    {id:25,name:"Prada Americas Cup",price:77935,category:"sneaker",rating:4.6,badge:"Premium",story:"Italian luxury sport sneaker icon.",image:"Prada – America’s Cup.jpg"},
    {id:26,name:"Alexander McQueen Oversized Sneaker",price:58595,category:"sneaker",rating:4.7,badge:"Popular",story:"Clean minimal luxury sneaker loved worldwide.",image:"Alexander McQueen – Oversized Sneaker.jpg"},
    {id:27,name:"New Balance 550 Aime Leon Dore",price:53251,category:"sneaker",rating:4.6,badge:"Retro",story:"Vintage basketball sneaker revival.",image:"New Balance – 550 Aimé Leon Dore.jpg"},
    {id:28,name:"Travis Scott Air Jordan 1",price:245999,category:"sneaker",rating:4.9,badge:"Hype",story:"Backward swoosh sneaker that broke the internet.",image:"Travis Scott – Air Jordan 1 Mocha.jpg"},
    {id:29,name:"Off White x Nike Air Presto",price:414061,category:"sneaker",rating:4.8,badge:"The Ten",story:"Iconic Virgil Abloh deconstructed design.",image:"Off-White – Nike Air Presto “The Ten”.jpg"},
    {id:30,name:"Air Jordan 1 Retro High OG Chicago",price:19290,category:"sneaker",rating:4.8,badge:"Classic",story:"The most legendary basketball sneaker ever.",image:"Nike – Air Jordan 1 Retro High OG “Chicago”.jpg"},

    // ================= T SHIRTS =================
    {id:31,name:"Louis Vuitton Monogram Gradient T-Shirt",price:95000,category:"tshirt",rating:4.9,badge:"Luxury",story:"Premium LV gradient monogram tee.",image:"Louis Vuitton – Monogram Gradient T-Shirt.jpg"},
    {id:32,name:"Dior Oblique Terry Cotton T-Shirt",price:85000,category:"tshirt",rating:4.8,badge:"Premium",story:"Signature Dior oblique pattern cotton tee.",image:"Dior – Oblique Terry Cotton T-Shirt.jpg"},
    {id:33,name:"Balenciaga Political Campaign Logo Tee",price:72000,category:"tshirt",rating:4.7,badge:"Streetwear",story:"Famous political logo oversized tee.",image:"Balenciaga – Political Campaign Logo Tee.jpg"},
    {id:34,name:"Gucci Blade Logo Oversized T-Shirt",price:68000,category:"tshirt",rating:4.7,badge:"Designer",story:"Bold Gucci blade logo statement piece.",image:"Gucci – Blade Logo Oversized T-Shirt.jpg"},
    {id:35,name:"Prada Triangle Logo Plaque T-Shirt",price:70000,category:"tshirt",rating:4.8,badge:"Minimal",story:"Minimalist Prada triangle plaque tee.",image:"Prada – Triangle Logo Plaque T-Shirt.jpg"},
    {id:36,name:"Amiri Core Logo T-Shirt",price:55000,category:"tshirt",rating:4.6,badge:"Premium Street",story:"Luxury LA streetwear staple.",image:"Amiri – Core Logo T-Shirt.jpg"},
    {id:37,name:"Off-White Diagonal Arrows T-Shirt",price:42000,category:"tshirt",rating:4.8,badge:"Iconic",story:"Signature Off-White diagonal arrows design.",image:"Off-White – Diagonal Arrows T-Shirt.jpg"},
    {id:38,name:"Palm Angels Classic Logo Tee",price:38000,category:"tshirt",rating:4.5,badge:"Popular",story:"Classic Palm Angels everyday tee.",image:"Palm Angels – Classic Logo Tee.jpg"},
    {id:39,name:"Fear of God Essentials Core Tee",price:18000,category:"tshirt",rating:4.4,badge:"Essential",story:"Minimal everyday premium basics.",image:"Fear of God Essentials – Core Tee.jpg"},
    {id:40,name:"Rhude Motor Sport T-Shirt",price:32000,category:"tshirt",rating:4.5,badge:"Racing",story:"Vintage motorsport aesthetic tee.",image:"Rhude – Motor Sport T-Shirt.jpg"},
    {id:41,name:"Gallery Dept Paint Splatter Tee",price:48000,category:"tshirt",rating:4.6,badge:"Artistic",story:"Hand-paint inspired luxury tee.",image:"Gallery Dept. – Paint Splatter Tee.jpg"},
    {id:42,name:"Chrome Hearts Horseshoe Logo T-Shirt",price:95000,category:"tshirt",rating:5.0,badge:"Luxury Street",story:"Iconic Chrome Hearts horseshoe branding.",image:"Chrome Hearts – Horseshoe Logo T-Shirt.jpg"},
    {id:43,name:"Supreme Box Logo Tee",price:40000,category:"tshirt",rating:5.0,badge:"Hype",story:"The most famous streetwear tee ever.",image:"Supreme – Box Logo Tee.jpg"},
    {id:44,name:"Travis Scott Cactus Jack Logo T-Shirt",price:22000,category:"tshirt",rating:4.6,badge:"Artist",story:"Cactus Jack merch essential.",image:"Travis Scott Cactus Jack – Logo T-Shirt.jpg"},
    {id:45,name:"Almost Gods Mythology Graphic Tee",price:7500,category:"tshirt",rating:4.3,badge:"Budget",story:"Affordable Indian luxury streetwear.",image:"Almost Gods – Mythology Graphic Tee.jpg"}

];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function stars(r){ return "★".repeat(Math.round(r)) + "☆".repeat(5-Math.round(r)); }

function displayProducts(list=products){
    const container = document.getElementById("products");
    container.innerHTML = "";
    list.forEach(p=>{
        container.innerHTML += `
        <div class="product-card">
            ${p.badge?`<div class="badge">${p.badge}</div>`:""}
            <img src="${p.image}" onclick="openModal(${p.id})">
            <h3>${p.name}</h3>
            <div>${stars(p.rating)}</div>
            <div class="price">₹${p.price.toLocaleString()}</div>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="toggleWishlist(${p.id})">❤</button>
        </div>`;
    });
    updateCounts();
}

function filterProducts(c){ displayProducts(c==="all"?products:products.filter(p=>p.category===c)); }

document.getElementById("searchInput").oninput = e => {
    displayProducts(products.filter(p=>p.name.toLowerCase().includes(e.target.value.toLowerCase())));
};

document.getElementById("sortPrice").onchange = e => {
    let sorted = [...products];
    if(e.target.value==="low") sorted.sort((a,b)=>a.price-b.price);
    if(e.target.value==="high") sorted.sort((a,b)=>b.price-a.price);
    displayProducts(sorted);
};

function addToCart(id){
    cart.push(products.find(p=>p.id===id));
    save();
    updateCart();
}

function toggleWishlist(id){
    const i = wishlist.indexOf(id);
    i > -1 ? wishlist.splice(i,1) : wishlist.push(id);
    save();
}

function save(){
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateCounts();
}

function updateCounts(){
    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("wishlist-count").innerText = wishlist.length;
}

function updateCart(){
    const c = document.getElementById("cart-items");
    let total = 0;
    c.innerHTML = "";
    cart.forEach((i,index)=>{
        total += i.price;
        c.innerHTML += `
        <div class="cart-item">
            <span class="cart-item-name">${i.name} - ₹${i.price.toLocaleString()}</span>
            <button class="own-now-btn" onclick="ownNow(${index}, this)">Own Now</button>
            <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        </div>`;
    });
    document.getElementById("total-price").innerText = total.toLocaleString();
}

function ownNow(index, btn){
    btn.innerText = "Out of Stock";
    btn.disabled = true;
    btn.style.background = "#D4AF37";
    btn.style.color = "#000";
    btn.style.cursor = "not-allowed";
}

function removeFromCart(index){
    cart.splice(index, 1);
    save();
    updateCart();
}

function toggleCart(){
    document.getElementById("cart").classList.toggle("active");
    updateCart();
}

function openModal(id){
    const p = products.find(x=>x.id===id);
    document.getElementById("productModal").style.display = "block";
    document.getElementById("modal-img").src = p.image;
    document.getElementById("modal-title").innerText = p.name;
    document.getElementById("modal-price").innerText = "₹"+p.price.toLocaleString();
    document.getElementById("modal-rating").innerText = stars(p.rating);
    document.getElementById("modal-story").innerText = p.story;

    document.getElementById("shareBtn").onclick = ()=>{
        navigator.share ? navigator.share({title:p.name,text:p.story,url:location.href}) : alert("Sharing not supported");
    }
}

function closeModal(){ document.getElementById("productModal").style.display="none"; }

function scrollToProducts(){ document.getElementById("products").scrollIntoView({behavior:"smooth"}); }

displayProducts();
updateCounts();
updateCart();

/* VIDEO SCROLL SLIDER */

const slides = document.querySelector(".slides");

let currentSlide = 0;
const totalSlides = 3;

window.addEventListener("wheel",(e)=>{

if(e.deltaY > 0){
if(currentSlide < totalSlides-1){
currentSlide++;
}
}

else{
if(currentSlide > 0){
currentSlide--;
}
}

slides.style.transform = "translateY(-"+currentSlide*100+"vh)";

});
