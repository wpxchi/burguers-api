
const express = require('express');
const app = express();
const cors = require('cors');


app.use(cors())
app.use(express.static("public"));
app.use(express.json());

const PORT = process.env.PORT || 3001;


app.listen(PORT, () => {
    console.log(`Listening on port: ${PORT}`);
});


let burguers=[
    {
        id:1,
        image:"/burguer.jpg",
        description:"la mejor hamburguesa del planeta",
        precio: 200
    },

    {
        id:2,
        image:"/burguer.jpg",
        description:"la mejor hamburguesa del planeta",
        precio: 200
    },

    {
        id:3,
        image:"/burguer.jpg",
        description:"la mejor hamburguesa del planeta",
        precio: 200
    },

    {
        id:4,
        image:"/burguer.jpg",
        description:"la mejor hamburguesa del planeta",
        precio: 200
    }
]

app.get("/", (req, res)=>{
res.json(burguers)
})

app.get("/burguer/:id", (req, res) => {
    const id = Number(req.params.id);

    const burguer = burguers.find(element => element.id === id);

    if (burguer) {
        return res.status(200).json(burguer);
    }

    return res
        .status(404)
        .send("<h1>No hay hamburguesas con ese id</h1>");
});


app.post("/create", (req, res)=>{
    const burguer=req.body
    const ids= burguers.map(b=> b.id)
    const Maxid= Math.max(...ids)

    const newBurguer={
        id:Maxid+1,
        image:burguer.image,
        description:burguer.description,
        precio:burguer.precio
    }

    burguers=[...burguers, newBurguer]
     
    return res
    .status(200)
    .json(burguer)
})

app.use((req, res)=>{
    res.status(404).send("<h1>Not Found<h1>")
})

console.log("Hola soy un nuevo servidor")
