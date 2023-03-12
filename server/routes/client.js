const express = require('express')

const router = express.Router()

const Client = require('../models/client')

router.get('/clients', async (req, res) => {
  try {
    const clients = await Client.find()
    res.status(200).json(clients)
    console.log(clients)
  } catch (error) {
    console.log(error)
  }
})

module.exports = router
