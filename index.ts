import express from "express";
const app = express();
app.use(express.static("public"));
app.set("view engine", "ejs");

app.set("port", 3000);
app.get("", (req, res) => {
  res.send("hello");
});
app.listen(app.get("port"), () => {
  console.log(`server is running on port https://localhost:${app.get("port")}`);
});
