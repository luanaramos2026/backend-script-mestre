const repo=require('../repositories/LeituraRepository');
const ApiError=require('../utils/ApiError');
module.exports={
 async list(opts){return repo.findAll(opts)},
 async get(id){let x=await repo.findById(id);if(!x)throw new ApiError(404,'Leitura não encontrada');return x},
 async create(d){if(!d.station_id||!d.timestamp)throw new ApiError(400,'Campos obrigatórios');return repo.create(d)},
 async update(id,d){await this.get(id);return repo.update(id,d)},
 async remove(id){await this.get(id);return repo.delete(id)},
 async importar(dados){
    return repo.bulkCreate(dados);
 },
 clear(){return repo.clear()}
};
