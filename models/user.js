const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose');
// yahi sab kuch hai by deafult schema jo ki username , hash and sakt add karega pehlke instal then required

const userSchema = new Schema({
    email:{
        type:String,
        require:true
    },
});

userSchema.plugin(passportLocalMongoose.default);

// user scheam as same as your schema name 
// deafult use karna padega

module.exports = mongoose.model('User', userSchema);


// yaha hum,ne sirf email likha hai schema me lekin password,userame pasport apne ap rakhyta hai apne schema me