const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;
//for signup/login


const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
});

userSchema.plugin(passportLocalMongoose);//username and password is automatic define by passport local mongoose, either we define or not.

module.exports = mongoose.model("User", userSchema);