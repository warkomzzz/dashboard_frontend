const mongoose = require('mongoose')
const express = require('express')
const cors = require('cors')

const app = express()
const port = 3001
const corsOptions = {
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002']
}
app.use(cors(corsOptions))

app.use('/api/v1', require('./routes/client'))
app.listen(port, () => {
  console.log(`Mi port${port}`)
})

// MongoDB

const mongoUsername = 'devuser'
const mongoPassword = 'devpassword'
const mongoDatabase = 'ingelsa_data_base'
const mongoHost = 'localhost'
const mongoPort = '27017'

const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  authSource: 'admin'
}
const uri = `mongodb://${mongoUsername}:${mongoPassword}@${mongoHost}:${mongoPort}/${mongoDatabase}`
mongoose.set('strictQuery', true)
mongoose
  .connect(uri, options)
  .then(() => console.log('MongoDB connected...'))
  .catch((err) => console.log(err))

module.exports = app
