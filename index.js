const express = require("express");
const app = express();
const path = require("path");
const mongoose = require('mongoose');
const { Info, Detail, CpuInfo, Cart, Buy } = require("./model/schema.js");
let port = 8000;

app.set("views", "ejs_folder");
app.use(express.static(path.join(__dirname, "colour")));
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  res.set("Pragma", "no-cache");
  res.set("Expires", "0");
  next();
});



main().then(() => {
    console.log("conntected sucifuuly");
}).catch((error) => {
    console.log(error);
});
let cart = [];
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  res.set("Pragma", "no-cache");
  res.set("Expires", "0");
  next();
});




async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
  await Detail.deleteMany({});
  await CpuInfo.deleteMany({});
  await Buy.deleteMany({});

  await Detail.insertMany([{
    username: "anthonyaubrey",
    title: "RTX 5080 + Ryzen 9 9950X",
    cpu: "AMD Ryzen 9 9950X",
    gpu: "GeForce RTX 5080",
    price: 4776.77,
    imageUrl: "https://tse3.mm.bing.net/th/id/OIP.vkNT2_Fxv1z0RLfZ9drigAHaIC?rs=1&pid=ImgDetMain&o=7&rm=3",
    count : 0
  },
  {
    username : "JammyMunkyTech",
    title:"Portable White Desktop Gaming PC",
    cpu : "AMD Ryzen 5 5600",
    gpu : "GeForce RTX 5060",
    price:1564.15,
    imageUrl:"https://www.geekawhat.com/wp-content/uploads/2022/09/White-Themed-RTX-3060Ti-PC-Build-Featured-Image-1250x700.jpg",
    count : 0

  },
  {
    username : "jonogueira",
    title: "My First Build",
    cpu : "AMD Ryzen 7 7700X",
    gpu : "Radeon RX 7800 XT",
    price : 2289.28,
    imageUrl : "https://preview.redd.it/my-first-pc-build-v0-sjhg0204vhga1.jpg?width=1080&crop=smart&auto=webp&s=264079367882cedf69c08104aadfeaa793860bda",
    count : 0

  },
  {
    username : "Samarium150",
    title : "Black&White Equilibrium",
    cpu : "AMD Ryzen 9 9950X3D",
    gpu : "GeForce RTX 5090",
    price : 5212.10,
    imageUrl : "https://preview.redd.it/s3wq89dnfct61.jpg?width=640&crop=smart&auto=webp&s=8589959491d631c7f97a06ebdca6b95c3edab3bb",
    count : 0
  },
  {
    username : "Lopeeeee",
    title : "Current",
    cpu : "Intel Core i5-10600KF",
    gpu : "GeForce GTX 1660 SUPER",
    price : 1436.28,
    imageUrl : "https://tse1.mm.bing.net/th/id/OIP.VhmEZd3oxffGgjtl_3pedgHaNK?rs=1&pid=ImgDetMain&o=7&rm=3",
    count : 0
  },
  {
    username: "IamMoon889",
    title : "My first custom build",
    cpu : "AMD Ryzen 5 5600G (@4.4 GHz)",
    gpu : "Arc A380",
    price : 1069.78,
    imageUrl : "https://preview.redd.it/my-first-custom-build-v0-ilchx67spbba1.jpg?width=1440&format=pjpg&auto=webp&s=867935a5cdeaac0c1b9e0e1643d8ae9f45d24359",
    count : 0
  },
  {
    username : "dirtdigger110",
    title : "White PC (5070ti)",
    cpu : "Intel Core i5-14400F",
    gpu : "GeForce RTX 5070 Ti",
    price : 2289.28,
    imageUrl : "https://tse4.mm.bing.net/th/id/OIP.G6wboABcYOKAEjNIrX84cwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    count : 0
  },
  {
    username : "CtrapC",
    title : "Black and White Lian Li Mini V2",
    cpu : "AMD Ryzen 7 7800X3D",
    gpu : "GeForce RTX 5080",
    price : 5212.10,
    imageUrl : "https://preview.redd.it/n40qk8glncb61.jpg?auto=webp&s=af81bc8556e6e218ccf44c88886c59da50e50407",
    count : 0 
  },
  {
  username: "coleescover",
  title: "No Compromise",
  cpu: "AMD Ryzen 7 9800X3D",
  gpu: "GeForce RTX 5090",
  price: 10384.04,
  imageUrl: "https://media.karousell.com/media/photos/products/2020/04/03/high_end_no_compromise_custom_gaming_editing_pc_for_all_your_editing_and_gaming_needs_1585928228_afe66ceb_progressive.jpg", 
  count: 0
},
{
  username: "nekooushi",
  title: "Aorus Ice",
  cpu: "AMD Ryzen 9 7950X3D",
  gpu: "GeForce RTX 4080 SUPER",
  price: 4897.00,
  imageUrl: "https://www.gigabyte.com/FileUpload/Global/KeyFeature/3781/innergigabyte/images/product/summary.png",
  count: 0
},
{
  username: "jcbashy​am",
  title: "COOJ Z-18 - RTX 5080 - 9800X3D",
  cpu: "AMD Ryzen 7 9800X3D",
  gpu: "GeForce RTX 5080",
  price: 2819.51,
  imageUrl: "https://tse4.mm.bing.net/th/id/OIP.7ayK2_TMkJt9V7vR1XNOKwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
  count: 0
},
{
  username: "Speedbird23",
  title: "Rebuild Turned Into New Build",
  cpu: "AMD Ryzen 7 9800X3D",
  gpu: "Radeon RX 7900 XTX",
  price: 4577.46,
  imageUrl: "https://cdn.mos.cms.futurecdn.net/MTNYEyWTNTPURkADAP2p7h-1200-80.jpg",
  count: 0
}



]);
await CpuInfo.insertMany([
  {
    product: "AMD Ryzen 7 7800X3D",
    manufacturer: "AMD",
    clock: "4.2 GHz",
    cores: 8,
    price: 349,
    imageUrl: "https://www.pcgamesn.com/wp-content/sites/pcgamesn/2023/07/amd-ryzen-7800x3d-review-where-to-buy.jpg"
  },
  {
    product: "Intel Core i7-13700K",
    manufacturer: "Intel",
    clock: "3.4 GHz",
    cores: 16,
    price: 379,
    imageUrl: "https://www.nexxcom.lk/wp-content/uploads/2022/10/INTEL%C2%AE-CORE%E2%84%A2-i7-13700K-PROCESSOR-copy-min.png"
  },
  {
    product: "AMD Ryzen 5 5600",
    manufacturer: "AMD",
    clock: "3.5 GHz",
    cores: 6,
    price: 149,
    imageUrl: "https://tse3.mm.bing.net/th/id/OIP.kudC_J1NJod6xZQYfpv7ogHaFj?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    product: "Intel Core i9-14900K",
    manufacturer: "Intel",
    clock: "3.2 GHz",
    cores: 24,
    price: 599,
    imageUrl: "https://computercity.com/wp-content/uploads/51ZKpp9PV0L1.jpg"
  },
  {
    product: "AMD Ryzen 9 9950X",
    manufacturer: "AMD",
    clock: "4.5 GHz",
    cores: 16,
    price: 699,
    imageUrl: "https://cdn.mos.cms.futurecdn.net/ju5z4CnrP9ZDMTDVjpdh2n.jpg"
  }
  ]);
  

}
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  next();
});
app.get("/signup", (req, res) => {
  res.render("signup.ejs");
});


app.get("/login", (req, res) => {
  res.render("login.ejs");
});
app.get("/BuildYourPC", (req, res) => {
  res.render("mainpage.ejs"); 
});


app.post("/BuildYourPC", async(req, res) => {
  let {name : name,email : email, number : number, password : password} = req.body;
  let saveData = new Info({
    name,
    email,
    number,
    password
  });
  console.log(saveData);
  await saveData.save();

  res.render("mainpage.ejs");

});

app.post("/BuildYourPC/login", async(req, res) => {
  let {email , password} = req.body;
  let user = await Info.findOne({ email, password });
  if(user){
    res.render("mainpage.ejs");
  }
  else{
     res.render("login.ejs", { error: "Invalid email or password!" });
  }
});


app.get("/BuildYourPC/browse", (req, res) => {
  res.render("browse.ejs");
});

app.get("/BuildYourPC/BuildGuides", (req, res) => {
  res.render("guide.ejs");
});


app.get("/BuildYourPC/CompletedBuilds", (req, res) => {
  res.render("iteams.ejs");
});

app.get("/BuildYourPC/SystemBuild", (req, res) => {
    
  res.render("system.ejs");
});

app.get("/BuildYourPC/SystemBuild/cpu", async(req, res) => {
  let info = await CpuInfo.find({});
  res.render("cpu.ejs",{info : info});
});
app.get("/BuildYourPC/SystemBuild/add/:id", async(req, res) => {
  let { id } = req.params;
   let i = await CpuInfo.findById(id);
   if(i){
   let exist = cart.find((x) => x._id.toString() === id);
   if(!exist){
    cart.push(i);
   }
  }
  let pro = await CpuInfo.findById(id);
  await Buy.create({
     product: pro.product,
  price: pro.price
  });
  
  
   res.render("saved.ejs", {cart : cart});
});
app.get("/BuildYourPC/SystemBuild/cart", (req, res) => {
  res.render("saved.ejs", {cart});
});
app.get("/BuildYourPC/SystemBuild/cart/remove/:id", (req, res) => {
  const { id } = req.params;

  const index = cart.findIndex(item => item._id.toString() === id);

  if (index !== -1) {
    cart.splice(index, 1); 
  }
  

  res.redirect("/BuildYourPC/SystemBuild/cart?removed=true");
});
app.get("/BuildYourPC/SystemBuild/cart/buy/:id", async(req, res) => {
  let {id} = req.params;
  const detail = cart.find(item => item._id.toString() === id);
  await Buy.create({
    product : detail.product,
    price : detail.price
  });
  res.send("succesfuly buy");

});
app.get("/BuildYourPC/SystemBuild/cart", (req, res) => {
  res.setHeader('Cache-Control', 'no-store'); // 🧠 prevents cached back button view
  res.render("saved.ejs", { cart });
});

app.get("/BuildYourPC/SystemBuild/cart", (req, res) => {
  res.setHeader("Cache-Control", "no-store"); // prevent caching
  res.render("saved.ejs", { cart });
});
app.get("/BuildYourPC/SystemBuild/coller", (req, res) => {
  res.render("coller.ejs");
});

app.listen(port, () => {
    console.log("connected");
});


