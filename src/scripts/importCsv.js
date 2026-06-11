require("dotenv").config();

const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const sequelize = require("../config/database");
const { ensureDatabase } = require("../config/ensureDatabase");
const service = require("../services/LeituraService");

function readCsv(file){
    return new Promise((resolve,reject)=>{
        const rows=[];
        fs.createReadStream(file)
        .pipe(csv())
        .on("data", row=>rows.push(row))
        .on("end", ()=>resolve(rows))
        .on("error", reject);
    });
}

async function importar(){
    try{
        await ensureDatabase();
        await sequelize.sync();

        if(process.argv.includes("--clear")){
            await service.clear();
            console.log("Tabela limpa.");
        }

        const file=path.resolve(__dirname,"../../data/em.csv");
        const dados=await readCsv(file);

        await service.importar(dados);

        console.log(`${dados.length} registros importados.`);
    }catch(error){
        console.error(error.message);
        process.exitCode=1;
    }finally{
        await sequelize.close();
    }
}

importar();
