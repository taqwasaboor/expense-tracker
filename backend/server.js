const express = require ('express');
const mongoose = require ('mongoose');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const expenseRoutes = require('./routes/expenses');


const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

//connect to MongoDB
connectDB();

//MiddleWare
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes)

//Basic test route
app.get('/',(req,res) =>{
    res.json({message:'Expense Tracker API is running!'});
});

app.listen(PORT, () =>{
    console.log('Server running on port ' + PORT);
})