import { productItems } from "../models/products.js";

export let home = (req, res) => {
  let heading = `<h1> Hello Karan </h1>`;
  res.send(heading);
}

export let products =  (req, res) => {
  let heading = `<h1> Products </h1>`;
  res.send(productItems);
}