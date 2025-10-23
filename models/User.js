const {Schema, model} = require('mongoose')


const userSchema = new Schema(
    {
        name: {
            type: String,
            required: [true, 'name gebraucht'],
            trim: true,
            minlength: 2,
            maxlength: 60
        }
    }
)


module.exports = model('User', userSchema);