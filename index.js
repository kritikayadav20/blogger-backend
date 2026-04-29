const express = require('express');
const app = express();
const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
const dotenv = require("dotenv").config();
const cors = require('cors');

app.use(cors())

const dbConnection = require('./helper/mongoose');

dbConnection()
.then(() => {
        console.log('Connected to MongoDB');
        
        const authrouter = require('./routers/Auther');
        app.use('/author', authrouter);

        const catrouter = require('./routers/category');
        app.use('/category', catrouter);

        const commentrouter = require('./routers/comments');
        app.use('/comment', commentrouter);

        const postrouter = require('./routers/post');
        app.use('/post', postrouter);

        const userrouter = require('./routers/users');
        app.use('/users', userrouter);

        const PORT = Number(process.env.PORT) || 5001;
        app.listen(PORT, () => {
          console.log(`API listening on port ${PORT}`);
        });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });
