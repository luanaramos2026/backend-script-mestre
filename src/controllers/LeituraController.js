const service=require('../services/LeituraService');
const DTO=require('../dtos/LeituraResponseDTO');
module.exports={
 async list(req,res,next){try{const r=await service.list({limit:+(req.query.limit||20),offset:0});res.json({data:r.rows.map(DTO),meta:{total:r.count}})}catch(e){next(e)}},
 async get(req,res,next){try{res.json(DTO(await service.get(req.params.id)))}catch(e){next(e)}},
 async create(req,res,next){try{res.status(201).json(DTO(await service.create(req.body)))}catch(e){next(e)}},
 async update(req,res,next){try{await service.update(req.params.id,req.body);res.json({success:true})}catch(e){next(e)}},
 async remove(req,res,next){try{await service.remove(req.params.id);res.json({success:true})}catch(e){next(e)}},
 async clear(req,res,next){try{await service.clear();res.json({success:true})}catch(e){next(e)}}
};
