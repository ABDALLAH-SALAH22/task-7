const products = [
  { name: "iPhone 14", brand: "Apple", category: "Mobile", price: 37000, inStock: true, rating: 4.8 },
  { name: "Galaxy S24", brand: "Samsung", category: "Mobile", price: 33000, inStock: false, rating: 4.6 },
  { name: "MacBook Air", brand: "Apple", category: "Laptop", price: 52000, inStock: true, rating: 4.9 },
  { name: "HP Pavilion", brand: "HP", category: "Laptop", price: 27000, inStock: true, rating: 4.3 },
  { name: "Dell XPS", brand: "Dell", category: "Laptop", price: 45000, inStock: false, rating: 4.5 },
  { name: "AirPods Pro", brand: "Apple", category: "Accessories", price: 8000, inStock: true, rating: 4.7 },
  { name: "Galaxy Buds", brand: "Samsung", category: "Accessories", price: 6000, inStock: true, rating: 4.4 },
  { name: "Apple Watch", brand: "Apple", category: "Smart Watch", price: 18000, inStock: false, rating: 4.8 },
  { name: "Fitbit Charge 6", brand: "Fitbit", category: "Smart Watch", price: 9000, inStock: true, rating: 4.2 },
];

// هات كل المنتجات من فئة Laptop اللي تقييمها أعلى من 4.5.

const categorylaptop = products.filter((product) => product.category==="Laptop" && product.rating > 4.5)

// هات كل منتجات Apple المتوفرة فقط.
const categoryinstock= products.filter((product) => product.brand ==="Apple" && product.inStock)

// هات المنتجات اللي سعرها أقل من 10000 ومتوفرة.
const categoryprice = products.filter((product) => product.price <10000 && product.inStock )

// استخدم .reduce() عشان تحسب إجمالي أسعار المنتجات المتوفرة فقط.

const totalPrice = products
  .filter(product => product.inStock)
  .reduce((acc, product) => acc + product.price, 0);


// استخدم .reduce() أو .sort() عشان تجيب المنتج اللي عليه أعلى تقييم.

const highestRatedProduct = products.reduce((acc, product) => {
  return (product.rating > acc.rating) ? product : acc;
});

// اعمل مصفوفة جديدة فيها كل أسماء المنتجات المتوفرة بالشكل 

const allnameproduct = products
  .filter(product => product.inStock)
  .map(product => product.name);

// console.log(JSON.stringify(allnameproduct));


function productnames(title, arr) {
  console.log(title);
  console.log(arr);
  if (Array.isArray(arr)) {
    arr.forEach(product => {
      if (typeof product === 'object') {
        console.log(`name is ${product.name} | brand: ${product.brand} | price: ${product.price} EGP | rating: ${product.rating}`);
      } else {
        console.log(product);
      }
    });
  } else {
  
    console.log(arr);
  }
}

productnames("category laptop",categorylaptop)

productnames("brand apple" ,categoryinstock)

productnames("products priced under 10000", categoryprice);


productnames("total prices for available products only" ,totalPrice  )


productnames("product high rating" ,highestRatedProduct )



productnames("all name product instock" , allnameproduct)