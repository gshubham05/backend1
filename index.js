import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
let app = express();

app.use(express.json());
app.use(express.urlencoded());
app.use(cors());

app.set("view engine", "ejs");

let registration = [
  { name: "codeware", email: "codewareittech@gmail.com", pwd: "123" },
];
app.get("/", (req, res) => {
  console.log(registration);
  res.render("index");
});
app.get("/home", (req, res) => {
  let title = "NEW PAGE";
  res.render("allProducts.ejs", { title, name: "Karan", res: registration });
});
app.post("/send", (req, res) => {
  registration.push(req.body);
  console.log(req.body);
  res.redirect("/");
});
// show in the frontdesk
app.get("/admin/registration", (req, res) => {
  res.render("registration");
});

// data send from registration to backend
app.post("/admin/registration", (req, res) => {
  let { email, name, pwd } = req.body;
  let isEmail = registration.find((i) => i.email == email);
  console.log(req.body);

  if (isEmail) {
    return res.json({
      message: "User already exist",
      success: true,
      registration,
    });
  }

  // bcrypt

  bcrypt.genSalt(10, (err, salt) => {
    console.log(salt);
    bcrypt.hash(pwd, salt, (err, hash) => {
      console.log(hash);
      registration.push({
        name,
        email,
        pwd: hash,
      });
    });
  });

  // bcrypt
  res.json({
    message: "Successfully Registered",
    success: true,
    registration,
  });

});

app.get("/admin/login", (req, res) => {
  res.render("login");
});

app.post("/admin/login", (req, res) => {
  let { email, pwd } = req.body;
  // first check the email
  let isEmail = registration.find((i) => i.email == email);

  if (!isEmail) {
    return res.json({
      message: "User not exist",
      success: true,
      path: "/admin/registration",
    });
  }

  // check the password
  if (!(isEmail.pwd == pwd)) {
    return res.json({
      message: "invalid credentials",
      success: true,
      path: "/admin/login",
    });
  }

  res.json({
    message: `Welcome to ${isEmail.name}`,
    success: true,
    path: "/",
  });
});

app.get("/login", (req, res) => {
  res.json({
    message: "Hi..Admin",
    success: true,
    registration,
  });
});

app.get("/", (req, res) => {
  res.render("index");
});

app.listen(8000);
