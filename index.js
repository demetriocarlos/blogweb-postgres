const app = require("./app");
//const pool = require("./config/database")
const {sequelize} =  require("./config/db")

const PORT = process.env.PORT || 3000;

const start = async () => {
    try {
        await  sequelize.authenticate();

        console.log("✅ Conectado a PostgreSQL");

         //await sequelize.sync(); 

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })

        
    }catch (error) {   
        console.error("Error conectando a PostgreSQL");
        console.error(error.message);
    }
};

 
 start();



