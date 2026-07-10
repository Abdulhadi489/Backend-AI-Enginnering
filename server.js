const express = require('express');
const app = express();
const PORT = 3000;


//Endpoint1

app.get('/api/hello', (req, res) => {
    res.json({ message: "Hello ! the server is listening" });
});

//Endpoint2
app.get('/api/status', (req, res) => {
    res.json({ status: "active", uptime: process.uptime() });

});

//endpoint3
app.get('/', (req, res) => {
    res.send("Welcome to the server! Use /api/hello or /api/status to get responses.");
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});