// db.js
import mysql from "mysql2/promise";


// Configuración de la base de datos
export const db = await mysql.createPool({
host: "bijstbujtn8nd6vihciz-mysql.services.clever-cloud.com",
user: "ugdhsggwdsojkkpe",
password: "xdRM9BPBXQhxgyPRDlOA",
database: "bijstbujtn8nd6vihciz",
port: 3306,
waitForConnections: true,
connectionLimit: 10,
queueLimit: 0
});


// Función para probar la conexión
async function testConnection() {
try {
await db.query("SELECT 1");
console.log("✅ Conexión a la base de datos exitosa!");
} catch (err) {
console.error("❌ Error de conexión:", err);
}
}


// Ejecutar la prueba de conexión al importar db.js
testConnection();