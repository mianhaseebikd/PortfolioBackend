import app from './src/app.js'
import {connectDB} from './src/db/dbConnection.js'
import { seedPortfolioData } from './src/seed/seedPortfolio.js'


// Here Call DB Connection and Run Application 
connectDB()
    .then(() => {
        seedPortfolioData().then(() => {
            console.log("Default portfolio data verified.");
        });
        console.log("Database connection established successfully.");
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server is running on http://0.0.0.0:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
    });
