let Users = require('../models/users.model')
let bcrypt = require('bcrypt')
let signupService = async (data)=>{
    try{
        data.password = bcrypt.hashSync(data.password,10)
        data.username = `${data.nickname}_${Math.floor(1000 + Math.random()*9000)}`
        const users = new Users(data);
        await users.save()
        return {status :true}
    }

    catch(err){
        console.log(err);
        return{status:false,err:err.stack}
    }

}

module.exports = {signupService}