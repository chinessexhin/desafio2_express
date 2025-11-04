const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const PORT = 3000;
const FILE = "repertorio.json";

app.get("/canciones", (req, res) => {
  const canciones = JSON.parse(fs.readFileSync(FILE, "utf8"));
  res.json(canciones);
});

app.post("/canciones", (req, res) => {
  const canciones = JSON.parse(fs.readFileSync(FILE, "utf8"));
  canciones.push(req.body);
  fs.writeFileSync(FILE, JSON.stringify(canciones, null, 2));
  res.json({ message: "Canción agregada" });
});

app.put("/canciones/:id", (req, res) => {
  const { id } = req.params;
  let canciones = JSON.parse(fs.readFileSync(FILE, "utf8"));
  canciones = canciones.map((c) => (c.id == id ? req.body : c));
  fs.writeFileSync(FILE, JSON.stringify(canciones, null, 2));
  res.json({ message: "Canción actualizada" });
});

app.delete("/canciones/:id", (req, res) => {
  const { id } = req.params;
  let canciones = JSON.parse(fs.readFileSync(FILE, "utf8"));
  canciones = canciones.filter((c) => c.id != id);
  fs.writeFileSync(FILE, JSON.stringify(canciones, null, 2));
  res.json({ message: "Canción eliminada" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
