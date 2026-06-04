require('dotenv').config();
const mongoose = require("mongoose");
const app = require("./app"); 

const MONGO_URI = `mongodb://walmart_db_user:walmart0402@ac-kshwysw-shard-00-00.sohljbe.mongodb.net:27017,ac-kshwysw-shard-00-01.sohljbe.mongodb.net:27017,ac-kshwysw-shard-00-02.sohljbe.mongodb.net:27017/walmart_db?ssl=true&replicaSet=atlas-3c34im-shard-0&authSource=admin&appName=Walmart`;
const { API_VERSION, IP_SERVER } = require("./constants");

// AQUÍ ESTÁ EL CAMBIO: Cambiamos 3977 por 4000
const PORT = process.env.PORT || 3977; 

console.log("=== LA URI DETECTADA ES ==>", MONGO_URI);

mongoose.connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
        console.log("######################");
        console.log("######API REST######");
        console.log("######################");
        console.log(`http://${IP_SERVER}:${PORT}/api/${API_VERSION}`);
    });
  })
  .catch((error) => {
    console.error("Error de conexion:", error.message);
  });