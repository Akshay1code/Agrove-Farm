const Farm = require("../models/farm.model")
const AppError = require("../utils/AppError")

let fetchByCropAreaService = async (farm_id)=>{
    try{
        let totalArea = 0;
        let farmData = await Farm.findOne({farm_id:farm_id})
        let {fields} = farmData

        let cropByArea = fields.reduce((acc, field) => {
            const existing = acc.find(item => item.fieldName === field.fieldName);
            if (existing) {
                existing.area += field.fieldArea;
            } 
            else {
                acc.push({
                    name: field.fieldName,
                    area: field.fieldArea
                });
            }
            totalArea += field.fieldArea
            return acc;

        }, []);

        cropByArea = cropByArea.map((field)=>{
            return{
                ...field,
                percentage:Math.round((field.area/totalArea)*10000)/100
            }
        })

        let payload = {
            farmName:farmData.farmName,
            totalArea,
            cropByArea
        }
        return payload;
    }
    catch(err){
        throw new AppError('Analytics side problem'+err,500)
    }
}
module.exports ={fetchByCropAreaService}