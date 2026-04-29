import app from './src/app.js'
import {connectDB} from './src/db/dbConnection.js'


// Here Call DB Connection and Run Application 
connectDB()
    .then(() => {
        console.log("Database connection established successfully.");
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
    });
