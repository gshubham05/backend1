import express from "express";
import { home } from "../controllers/practice.js";

let practiceRoute = express.Router();

practiceRoute.get("/", home);
practiceRoute.post("/data", (req, res) => {
  console.log(req.body);
});

export default practiceRoute;









// Methods

// GET -> DATA GET BACKEND -> TO FRONTEND
//         GET SE B DATA SEND KIYA JA SKTA HAIN
//         GET K THROUGH DATA URL SHOW HOTA HAIN 
// POST -> DATA SEND TO BACKEND
// DATA JATA URL K THROUGH HE HAIN BUT SHOW NAHI HOTA


// mera data -> url -> backend 
// json -> jsobject

// express.json()

// url to backend
// frotend to url to backend
// jsobject -> json -> jsobject 

// msg(eng) -> coded -> uncodeded

