import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
let app = express();

app.use(express.json());
app.use(express.urlencoded());
app.use(cors());

app.set("view engine", "ejs");

let registration = [
  {
    email: "codewareit@gmail.com",
    name: "codewareIT",
    pwd: "$2b$10$7g3MNoFml4DJ5Z.2mHKSGOXDBbXaM/qEytyNgrpjQgFADtuSohbuW",
  },
  {
    email: "codeware@gmail.com",
    name: "codeware",
    pwd: "$2b$10$GKjMsaTPMN/Ez3kb3qQYFe4P9yUIBrypa5tylvM/xHgLmjMm87Ffy",
  },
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
app.post("/admin/registration", async (req, res) => {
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

  // bcrypt.genSalt(10,(err,salt)=>{
  //   console.log(salt)
  //   bcrypt.hash("k",salt,(err,hash)=>{
  //     console.log(hash)
  //   })
  // })

  let d = await bcrypt.hash(pwd, 10);
  console.log(d);

  registration.push({
    email,
    name,
    pwd: d,
  });

  // // bcrypt
  res.json({
    message: "Successfully Registered",
    success: true,
    registration,
  });
});

app.get("/admin/login", (req, res) => {
  res.render("login");
});

app.post("/admin/login", async (req, res) => {
  let { email, pwd } = req.body;
  // first check the email
  let isEmail = registration.find((i) => i.email == email);

  if (!isEmail) {
    return res.json({
      message: "User not exist",
      success: true,
    });
  }

  // check the password
  let isPwd = await bcrypt.compare(pwd, isEmail.pwd);
  if (!isPwd) {
    return res.json({
      message: "invalid credentials",
      success: true,
    });
  }

  res.json({
    message: `Welcome to ${isEmail.name}`,
    success: true,
    isEmail,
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
