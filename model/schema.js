const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const Userschema = new Schema({
  name : {
    type : String,
    required : true
  },
  email : {
    type : String,
    required : true
  },
  number : {
    type : Number,
    required : true
  },
  password : {
    type : String,
    required : true
  }
  
});

const iteamSchema = new Schema({
  username : {
    type: String,
    required : true
  },
  title : {
    type : String,
    required : true
  },
  cpu : {
    type : String,
    required : true
  },
  gpu : {
    type : String,
    required : true
  },
  price : {
    type : Number,
    required : true
  },
   imageUrl: {               
    type: String,
    required: true
  },
  count : {
    type: Number,
    required: true,
    default : 0
  }
  
});

const cpuSchema = new Schema({
  product : {
    type : String,
    required : true
  },
  
  manufacturer : {
    type : String,
    required : true
  },
  cores : {
    type : Number,
    required : true
  },
  price : {
    type : Number,
    required : true
  },
  imageUrl:
   { type: String, 
    required: true }

});
const cartSchema = new Schema({
  product: String,
  price: Number,
  image: String
});
const buySchema = new Schema({
  product :{
    type : String,
    required : true
  },
  price : {
    type : Number,
    required : true
  }
});
const Cart = mongoose.model("Cart", cartSchema);
const Detail = mongoose.model("Detail", iteamSchema);
const Info = mongoose.model("Info", Userschema);
const CpuInfo = mongoose.model("CpuInfo", cpuSchema);
const Buy = mongoose.model("Buy", buySchema);
module.exports = {Info, Detail, CpuInfo, Cart, Buy};