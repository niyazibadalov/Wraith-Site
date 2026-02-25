let cartList = document.getElementById('cartList');
let productList = document.getElementById('productList');
let sebet = [];
let cartcount = document.getElementById("cartcount");

function opencart() {
    let modal = document.getElementById('modal');
    modal.style.display = (modal.style.display === 'none' || modal.style.display === '') ? 'block' : 'none';
}

class Product {
    constructor(id, ad, qiymet, category, img) {
        this.id = id;
        this.ad = ad;
        this.qiymet = qiymet;
        this.category = category;
        this.img = img;
    }

    showProduct() {
        return `<div id="${this.id}" class="bg-white shadow-sm border border-gray-200 rounded-lg p-3">
                    <a href="javascript:void(0)" class="block">
                        <div class="aspect-[12/11] bg-gray-100 rounded-lg p-4">
                            <img src="${this.img}" class="w-full h-full object-contain" />
                        </div>
                        <div class="flex gap-2 mt-4">
                            <h5 class="text-base font-semibold text-slate-900">${this.ad}</h5>
                            <h6 class="text-base text-slate-900 font-bold ml-auto">${this.qiymet} AZN</h6>
                        </div>
                        <p class="text-slate-600 text-[13px] mt-2">${this.category}</p>
                    </a>
                    <div class="flex items-center gap-2 mt-6">
                        <div class="bg-pink-200 hover:bg-pink-300 w-12 h-9 flex items-center justify-center rounded-lg cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16px" class="fill-pink-600" viewBox="0 0 64 64">
                                <path d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"></path>
                            </svg>
                        </div>
                        <button onclick="addbasket(${this.id})" type="button" class="text-sm px-2 py-2 font-medium cursor-pointer w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg">
                            Add to cart
                        </button>
                    </div>
                </div>`;
    }
}

let AllProduct = [
    new Product(1, "ATK A9", 1.299, "Elektronika", "https://wraithesports.com/cdn/shop/files/atk_a9_pembe.jpg?v=1745930184&width=400"),
    new Product(2, "ATK SKY W1", 1.199, "Elektronika", "https://wraithesports.com/cdn/shop/files/Siyah_5e2a4caa-0b97-4949-bc3b-82c55d937865.png?v=1765372952&width=400"),
    new Product(3, "FGG Madlions MAD60", 2.199, "Elektronika", "https://wraithesports.com/cdn/shop/files/FGG_Madlions_MAD60_beyaz.jpg?v=1740405969&width=400"),
    new Product(4, "ATK RS6 Klavye", 5.999, "Elektronika", "https://wraithesports.com/cdn/shop/files/PASPAS.png?v=1769690410&width=400"),
    new Product(5, "Spirit of Aim Pro Mousepad", 1.899, "Elektronika", "https://wraithesports.com/cdn/shop/files/SiyahKutu.png?v=1763985598&width=400"),
    new Product(6, "Wraith Ace Series Mousepad", 2.199, "Elektronika", "https://wraithesports.com/cdn/shop/files/50x50.png?v=1759489035&width=400"),
    new Product(7, "ATK Neptune N9 Wireless", 2.199, "Elektronika", "https://wraithesports.com/cdn/shop/files/N9_Siyah.png?v=1768554315&width=400"),
    new Product(8, "Fantech Harmony Pro Wireless", 3.899, "Elektronika", "https://wraithesports.com/cdn/shop/files/fantech_kulaklik2.jpg?v=1738738106&width=400")
];

// Məhsulları ekrana çıxarırıq
AllProduct.forEach(item => {
    productList.innerHTML += item.showProduct();
});

function addbasket(id) {
    sebet.push(id);
    showsebet();
    cartcount.innerHTML = sebet.length;
}

function showsebet() {
    cartList.innerHTML = "";
    cartList.innerHTML = sebet.map((id, index) => {
        const product = AllProduct.find(p => p.id === id);
        return `
        <div class="grid md:grid-cols-4 items-center md:gap-4 gap-6 py-4 border-b">
            <div class="col-span-2 flex items-center gap-6">
                <div class="w-20 h-20 shrink-0">
                    <img src="${product.img}" class="w-full h-full object-contain" />
                </div>
                <div>
                    <h3 class="text-[15px] font-semibold text-slate-900">${product.ad}</h3>
                    <h6 class="text-sm text-slate-500 mt-1">Color: <span class="ml-2 font-semibold">${product.category}</span></h6>
                </div>
            </div>
            <div class="flex items-center gap-4">
                <span class="font-semibold text-[15px]">1</span>
            </div>
            <div class="flex items-center">
                <h4 class="text-[15px] font-semibold text-slate-900">${product.qiymet}</h4>
                <svg onclick="removeBasket(${index})" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 cursor-pointer shrink-0 fill-red-500 ml-auto" viewBox="0 0 320.591 320.591">
                    <path d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z"></path>
                    <path d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z"></path>
                </svg>
            </div>
        </div>`;
    }).join("");
}

function removeBasket(index) {
    sebet.splice(index, 1);
    showsebet();
    cartcount.innerHTML = sebet.length;
    if (sebet.length === 0) {
        document.getElementById('modal').style.display = 'none';
    }
}

