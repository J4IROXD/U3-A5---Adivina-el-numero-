import app from "./app.js";
import "dotenv/config";

// extraer el valor de port del .env
const PORT = process.env.PORT

app.listen(PORT,()=>{
 console.log("El servidor inicio en el puerto " + PORT)
})