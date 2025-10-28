import data from './data/products.json'

console.log(data); // виведе весь JSON

const { products, favoriteProduct, user } = data;

console.log(products);        // масив усіх продуктів
console.log(favoriteProduct); // улюблений продукт
console.log(user);            // дані користувача