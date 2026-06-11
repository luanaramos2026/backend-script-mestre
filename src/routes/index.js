const r=require('express').Router();
const leitura=require('./leituraRoutes');
r.get('/',(req,res)=>res.json({message:'API em execução',database:'db_em'}));
r.get('/api',(req,res)=>res.json({routes:['/api/health','/api/leituras']}));
r.get('/api/health',(req,res)=>res.json({status:'ok'}));
r.use('/api/leituras',leitura);
module.exports=r;
