import express from "express";
const app = express();

app.get("/", (req, res) => {
    res.send("Server is ready");
})

// get a list of 5 jokes
app.get('/api/jokes', (req, res) => {

    const jokes = [
        {
            id: 1,
            title: "A joke",
            content : "A joke context"  
        },
        {
            id: 2,
            title: "Another joke",
            content : "A joke context"  
        },
        {
            id: 3,
            title: "Another joke",
            content : "A joke context"  
        },
        {
            id: 4,
            title: "Another joke",
            content : "A joke context"  
        },
        {
            id: 5,
            title: "Another joke",
            content : "A joke context"  
        }
    ]
    res.json(jokes);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});