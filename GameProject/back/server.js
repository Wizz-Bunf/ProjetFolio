import express from 'express';
const app = express ();
const port = process.env. PORT || 8000;

app.get('/', (req, res) => {
    res.set('Content-Type', 'text/html');
    res.send('Youpi ça marche :-)');
})
app.listen(port, () => {
    console.log(`Youpi, le serveur est en marche sur http://localhost:${port}`)
})