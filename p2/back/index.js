//carregando variaveis de ambiente, a chave
require('dotenv').config();
const express = require('express');
const app = express();
const axios = require('axios');
//
app.get('/fotos', async (req, res) => {
const { date, start_date, end_date } = req.query;
const fotoDoDia = axios.create({
    baseURL:'https://api.nasa.gov/planetary/apod'
});
//
const result = await fotoDoDia.get('/', {
    //parametros da requisicao
    params: {
        api_key: process.env.FOTO_DO_DIA,
        date: date,
        start_date: start_date,
        end_date: end_date
    }
})
res.json(result.data);
});




//porta que sera usada
const port = 3000; 
{
    app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
}


