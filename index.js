const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const { postMessageToThread } = require('worker_threads');

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set(express.static(path.join(__dirname, 'public')));

let posts = [
    {
        username: "John Doe",
        content: "This is my first post!"
    },
    {
        username: "Jane Smith",
        content: "Hello everyone, nice to meet you!"
    },
    {
        username: "Alice Johnson",
        content: "Just had a great day at the park!"
    }
];


app.get("/posts", (req, res)=> {
    res.render("index.ejs", { posts });
})

app.get("/posts/new", (req, res)=> {
    res.render("new.ejs");
})

app.post("/posts", (req, res)=> {
   let { username, content } = req.body;
   posts.push({ username, content });
   res.redirect("/posts");
})

app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
})