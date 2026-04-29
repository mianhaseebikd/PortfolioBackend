import express from 'express';
import dotenv from "dotenv";

// Configuration of .env 
dotenv.config();

const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!')
})

export default app;