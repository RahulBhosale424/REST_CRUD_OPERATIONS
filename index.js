const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const { v4 : uuidv4} = require('uuid'); 
const methodOverride = require('method-override');
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

let posts = [
    {
        id: uuidv4(),
        username: "John Doe",
        content: "This is my first post!"
    },
    {
        id: uuidv4(),
        username: "Jane Smith",
        content: "Hello everyone, nice to meet you!"
    },
    {
        id: uuidv4(),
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
   let id = uuidv4();
   posts.push({ id, username, content });
   res.redirect("/posts");
})

app.get("/posts/:id", (req, res)=> {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post });
})

app.patch("/posts/:id", (req, res)=> {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");
})

app.get("/posts/:id/edit", (req, res) =>{
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", { post });

})

app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => p.id !== id);
    res.redirect("/posts");
})

app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
})