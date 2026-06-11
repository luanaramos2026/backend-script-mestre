const Leitura=require('../models/Leitura');
module.exports={
 findAll(o){return Leitura.findAndCountAll(o)},
 findById(id){return Leitura.findByPk(id)},
 create(d){return Leitura.create(d)},
 update(id,d){return Leitura.update(d,{where:{id}})},
 delete(id){return Leitura.destroy({where:{id}})},
 clear(){return Leitura.destroy({truncate:true,restartIdentity:true})},
 bulkCreate(dados){
    return Leitura.bulkCreate(dados);
 }
};
