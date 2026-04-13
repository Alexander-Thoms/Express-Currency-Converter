const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const api = process.env.API_KEY;
app.use(express.urlencoded({extended: true}));
const port = 8080;
const errorstatus = 'error 500';



app.get('/', (req, res)=>{
    
    
    res.send(`
     <html>
     <head>
     <title>cad currency convert</title>
     </head>
     <body>
     <h1>currency app</h1>
     <a href="/cad">cad dollar</a>
     <form action="/cad" method="post">
     <select name="currency">
     <option value="CAD" name="CAD">cad</option>
     <option value="USD" name="USD">usd</option>
     <option value="EUR" name="EUR">eur</option>
     </select> 
    <form action="/cad" method="post">
     <select name="fromcurr">
     <option value="CAD" name="CAD">cad</option>
     <option value="USD" name="USD">usd</option>
     <option value="EUR" name="EUR">eur</option>
     </select> 
     <br>
     <input type="number" name="amount">
     <br>
     <input type="text" name="result"/>
     <br>
     <input type="submit" value="convert"/>
     </form>
     </body>
     </html>
    `);
});

app.post('/cad', async(req, res)=>{
fromcash = req.body.fromcurr    
cash = req.body.currency;
const url = `https://currency-converter241.p.rapidapi.com/conversion_rate?from=${cash}&to=${fromcash}`;

const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': api,
    'x-rapidapi-host': 'currency-converter241.p.rapidapi.com'
  }
};
    try{
        const response = await fetch(url, options);
        const result = await response.json();
        console.log(result); 
        const amount = parseFloat(req.body.amount);
        console.log(cash)
        rate = result.rate;
        res.send(`$${amount} ${cash} is worth ${(rate*amount).toFixed(2)} dollars`);

    }catch(err){
        console.error(err);
    }
});


app.listen(port,()=>{
    console.log("Server is running on port: ", port);
});