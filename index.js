import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import { db } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const SECRET = "mi_secreto_super_seguro";

// LOGIN solo con correo
app.post("/api/login", async (req, res) => {
  const { correo } = req.body;
  try {
    const [rows] = await db.query("SELECT * FROM Dueno WHERE correo = ?", [correo]);
    if (rows.length === 0) return res.status(400).json({ error: "Correo no encontrado" });

    const user = rows[0];
    const token = jwt.sign({ id_dueno: user.id_dueno, nombre: user.nombre }, SECRET, { expiresIn: "2h" });
    res.json({ message: "Login exitoso", token });
  } catch (err) {
    res.status(500).json({ error: "Error en login" });
  }
});

// Middleware para rutas protegidas
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ error: "No autorizado" });

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Token inválido" });
  }
}

// CRUD MENU
app.get("/api/menu", authMiddleware, async (req, res) => {
  const [rows] = await db.query("SELECT * FROM Menu");
  res.json(rows);
});

app.post("/api/menu", authMiddleware, async (req, res) => {
  const { nombre_plato, categoria, precio } = req.body;
  await db.query("INSERT INTO Menu (nombre_plato, categoria, precio) VALUES (?, ?, ?)", [nombre_plato, categoria, precio]);
  res.json({ message: "Plato agregado" });
});

app.delete("/api/menu/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  await db.query("DELETE FROM Menu WHERE id_plato = ?", [id]);
  res.json({ message: "Plato eliminado" });
});

// CRUD EMPLEADOS
app.get("/api/empleados", authMiddleware, async (req, res) => {
  const [rows] = await db.query("SELECT * FROM Empleados");
  res.json(rows);
});

app.post("/api/empleados", authMiddleware, async (req, res) => {
  const { nombre, puesto, salario } = req.body;
  const id_dueno = req.user.id_dueno;
  await db.query("INSERT INTO Empleados (nombre, puesto, salario, id_dueno) VALUES (?, ?, ?, ?)", [nombre, puesto, salario, id_dueno]);
  res.json({ message: "Empleado agregado" });
});

app.delete("/api/empleados/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  await db.query("DELETE FROM Empleados WHERE id_empleado = ?", [id]);
  res.json({ message: "Empleado eliminado" });
});

// CRUD VENTAS
app.get("/api/ventas", authMiddleware, async (req, res) => {
  const [rows] = await db.query("SELECT * FROM Ventas");
  res.json(rows);
});

app.post("/api/ventas", authMiddleware, async (req, res) => {
  const { id_plato, cantidad, fecha, id_empleado } = req.body;
  await db.query("INSERT INTO Ventas (id_plato, cantidad, fecha, id_empleado) VALUES (?, ?, ?, ?)", [id_plato, cantidad, fecha, id_empleado]);
  res.json({ message: "Venta registrada" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));