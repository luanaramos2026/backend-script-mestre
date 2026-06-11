const r=require('express').Router();
const c=require('../controllers/LeituraController');
r.get('/',c.list);r.get('/:id',c.get);r.post('/',c.create);r.put('/:id',c.update);r.delete('/:id',c.remove);r.delete('/',c.clear);
module.exports=r;
