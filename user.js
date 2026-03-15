let mongoose = require('mongoose')

let userSchema = new mongoose.Schema({
    name:{type:String,require:true},
    age: {type:Number},
    favoriteFoods:[String]
})

module.exports = mongoose.model('user', userSchema)