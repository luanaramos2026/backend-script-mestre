require('dotenv').config();
const app=require('./app');
const {ensureDatabase}=require('./config/ensureDatabase');
const sequelize=require('./config/database');

(async()=>{
 await ensureDatabase();
 await sequelize.sync();
 app.listen(process.env.PORT||3000,()=>console.log('API online'));
})();
