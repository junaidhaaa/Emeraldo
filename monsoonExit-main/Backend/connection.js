const mongoose = require("mongoose");

mongoose
  .connect("mongodb+srv://junaidhaa224:junaidha@cluster0.jt7ms9t.mongodb.net/ideal?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => {
    console.log(" Connected to MongoDB Atlas");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });
