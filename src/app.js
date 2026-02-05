import express from "express";
import wineroutes from "./routers/wine.routes.js";

const app = express();

app.set("view engine", "ejs");
app.set("views", "src/views");

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/wines", wineroutes);

export default app;
