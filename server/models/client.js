const mongoose = require('mongoose')

const { Schema } = mongoose

const ClientSchema = new Schema({
  name: { type: String, required: true },
  address: { type: String, required: false },
  phone: { type: String, required: false },
  plants: { type: Array, require: true },
  logoImageUrl: { type: String, required: false }
})

const Client = mongoose.model('Client', ClientSchema)
module.exports = Client
