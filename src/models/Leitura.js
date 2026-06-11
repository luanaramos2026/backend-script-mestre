const {DataTypes}=require('sequelize');
const sequelize=require('../config/database');
module.exports=sequelize.define('Leitura',{
 id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true},
 station_id:{type:DataTypes.STRING,allowNull:false},
 timestamp:{type:DataTypes.DATE,allowNull:false},
 temperature_c:{type:DataTypes.DOUBLE,allowNull:false},
 humidity_pct:{type:DataTypes.DOUBLE,allowNull:false}
},{tableName:'leituras',schema:'public',timestamps:false});
