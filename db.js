
import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",      
  password: "",       
  database: "parcial2"
});

connection.connect((err) => {
  if (err) {
    console.error("Error de conexión a la base de datos:", err);
  } else {
    console.log("Conectado a la base de datos");
  }
});

export default connection;
