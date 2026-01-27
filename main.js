function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

const products = [
  new Product(1, "iPhone 15 Pro", 35000000, 10, "Phones", true),
  new Product(2, "Samsung Galaxy S24", 28000000, 0, "Phones", true),
  new Product(3, "MacBook Air M2", 32000000, 5, "Laptops", true),
  new Product(4, "Dell XPS 13", 29000000, 3, "Laptops", false),
  new Product(5, "AirPods Pro", 6000000, 20, "Accessories", true),
  new Product(6, "Magic Mouse", 2500000, 0, "Accessories", false),
];


var nameAndPrice = products.map(function(product){
    return {
        name :product.name,
        price : product.price
    }
})
console.log("Name and Price of Products:", nameAndPrice);

var stockProducts = products.filter(function(product){
    return product.quantity > 0;
})
console.log("Products in Stock:", stockProducts);

var priceProduct = products.some(function(product){
    return product.price > 30000000;
})
console.log("Is there any product priced above 30,000,000 VND?:", priceProduct);

const allAccessoriesAvailable = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable === true);

console.log(allAccessoriesAvailable);

var totalValue = products.reduce(function(accumulator, product){
    return accumulator + (product.price * product.quantity);
}, 0)
console.log("Total Inventory Value:", totalValue);

for (const product of products) {
  const status = product.isAvailable ? "Đang bán" : "Ngừng bán";
  console.log(`${product.name} - ${product.category} - ${status}`);
}
for (const key in products[0]) {
  console.log(key + ":", products[0][key]);
}

const availableProducts = products.filter(product => product.isAvailable == true && product.quantity > 0)
.map(product => product.name);
console.log("Available Products:", availableProducts);
