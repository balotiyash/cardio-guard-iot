const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

let value = null;

app.get('/set/:value', (req, res) => {
    value = req.params.value;
    res.send(`Value set to: ${value}`);
});

app.get('/get', (req, res) => {
    if (value === null) {
        res.send('No value set.');
    } else {
        res.send(value);
    }
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
