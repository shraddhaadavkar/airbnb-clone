// const mongoose = require("mongoose");
// const Listing = require("../models/listing.js"); // update path if needed


const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL ='mongodb://localhost:27017/wanderlust';

main()
.then(() =>{
    console.log("connected DB");
})
.catch((err) =>{
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () =>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "691d57e0364585922f6117e1"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialzed");
}
 
initDB();

