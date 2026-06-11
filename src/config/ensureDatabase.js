const {Client}=require('pg');
async function ensureDatabase(){
 const c=new Client({host:process.env.DB_HOST,port:process.env.DB_PORT,database:process.env.DB_MAINTENANCE_NAME,user:process.env.DB_USER,password:process.env.DB_PASSWORD});
 await c.connect();
 const r=await c.query("select 1 from pg_database where datname=$1",[process.env.DB_NAME]);
 if(!r.rowCount) await c.query(`create database ${process.env.DB_NAME}`);
 await c.end();
}
module.exports={ensureDatabase};
