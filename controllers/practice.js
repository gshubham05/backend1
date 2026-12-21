import { productItems } from "../models/products.js";

export let home = (req, res) => {
  res.json({
    success: true,
    msg: "Backend link is working fine",
    productItems,
  });
}


// MVC (Model View Controller)

// client -> login -> credentials -> Controller -> Model -> Controller -> View