const parse=require('../utils/parseNumber');
class LeituraRequestDTO{
 constructor(d){this.station_id=d.station_id;this.timestamp=d.timestamp;this.temperature_c=parse(d.temperature_c);this.humidity_pct=parse(d.humidity_pct);}
}
module.exports=LeituraRequestDTO;
