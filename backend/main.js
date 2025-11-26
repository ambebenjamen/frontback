//require('dotevn').config();

const dotenv = require('dotenv');
dotenv.config();


const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
 const PORT = process.env.PORT || 5000;


mongoose.connect(process.env.DATABASE_URL)
.then(() => {
    const app = express();
    app.use(cors());
    app.use(express.json()); //all elements json format mawgoda fe body from user
    app.use(express.urlencoded({extended: true})); //form data

    //routes
    const blogRoute = require('./routes/blog.route');
    const authRoute = require('./routes/auth.route');
    const adminRoute = require('./routes/admin.route');

//   routes
    app.use('/api/blog', blogRoute);
    app.use('/api/auth', authRoute);
    app.use('/api/admin', adminRoute);


      
    app.listen(PORT, () => {
        console.log(`Server is running on port http://localhost:${PORT}`);
    });
    //routes
})
.catch((error) => {
    console.log('Database connection error:', error);
});



