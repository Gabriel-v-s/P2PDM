//carregando variaveis de ambiente, a chave
require('dotenv').config();
const express = require('express');
const app = express();
const axios = require('axios');
//

app.get('/search', async (req, res) => {
    const {q, nasa_id} = req.query;
const bib = axios.create({
    baseURL:'https://images-api.nasa.gov'
});
//
const result = await bib.get('/search', {
    //não sei se os parametros estão corretos
    params: {
        q: q,
        nasa_id: nasa_id,
        date: date,
        year_start: year_start,
        year_end: year_end,
        media_type: 'image'
    }
})
res.json(result.data);
});




//porta que sera usada
const port = 3001; 
app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));


