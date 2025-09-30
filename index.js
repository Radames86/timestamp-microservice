
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.static('public')); 

app.get("/", (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

function buildResponse(d){
  return { unix: d.getTime(), utc: d.toUTCString() }
}



app.get("/api/:date?", (req, res) => {
  const { date } = req.params;
  if(!date) return res.json(buildResponse(new Date()));

  const isDigitsOnly = /^[0-9]+$/.test(date);
  const parsed = isDigitsOnly ? new Date(Number(date)) : new Date(date);

  if(parsed.toString() === 'Invalid Date') {
    return res.json({ error: 'Invalid Date' });
  }
  return res.json(buildResponse(parsed));
});






const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Your app is listening on port ${port} `));
