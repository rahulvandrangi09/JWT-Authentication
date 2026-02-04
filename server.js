const express = require('express');
const jwt = require('jsonwebtoken');
require('dotenv').config()
const app = express();
app.use(express.json());    
const posts = [
    {
        'username' : 'Rahul',
        'Post' : 1
    },{
        'username': 'Ram',
        'Post' : 2
    }
]

app.get('/posts', authenticate, (req, res)=>{
    res.json(posts.filter(post => post.username === req.user.name))
})


function authenticate(req, res, next){
    const authHeader = req.headers['authorization']
    const token = authHeader.split(' ')[1];
    if(token == null    ){
        return res.sendStatus(401)
    }
    jwt.verify(token, process.env.ACCESS_TOKEN, (err, user) => {
        if(err) return res.sendStatus(403)
        req.user = user
        next()
    })
}



app.listen(3000, () => {
    console.log("Server is running on port 3000");
});