const mongoose = require('mongoose')

const { Schema } = mongoose

const DeviceSchema = new Schema({
  name: { type: String, required: true },
  selected: { type: Boolean, required: true },
  dId: { type: String, required: true },
  templateName: { type: String, required: true },
  templateId: { type: String, required: true },
  clientId: { type: String, required: true },
  plantId: { type: String, required: true },
  plantName: { type: String, required: true },
  password: { type: String, required: true },
  logoImageUrl: { type: String, required: false, default: '' }
})

const Device = mongoose.model('Device', DeviceSchema)
module.exports = Device
