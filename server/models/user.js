const mongoose = require('mongoose')

const { Schema } = mongoose

const UserSchema = new Schema({
  recoveryToken: { type: String, required: false, default: null },
  role: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  clientId: { type: String, required: true },
  plantId: { type: String, required: true },
  clientName: { type: String, required: true }
})

const User = mongoose.model('User', UserSchema)
module.exports = User
