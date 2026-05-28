import createItem from "./services/item.js";
import * as cartService from "./services/cart.js";

const cart = [];
const whishList = [];

console.log("Bem vindo ao seu carrinho da Shopee");

const item1 = await createItem("camisa", 46.99, 2);
const item2 = await createItem("calça", 49.99, 3);

await cartService.addItem(cart, item1);
await cartService.addItem(cart, item2);

await cartService.removeItemQuantity(cart, item1);
await cartService.removeItemQuantity(cart, item1);

await cartService.displayCart(cart);
await cartService.calculateTotal(cart);