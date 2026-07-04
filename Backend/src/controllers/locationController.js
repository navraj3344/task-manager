const Country = require("../models/Country")
const State = require("../models/State")
const City = require("../models/City")

//COUNTRY
exports.getCountries = async(req, res) => {
    const data = await Country.find()
    res.json(data)
}

exports.createCountry = async (req, res) => {
    const exists = await Country.findOne({ name: req.body.name })
    if(exists) return res.status(400).json({ message: "Duplicate Country" })

        const c = await Country.create(req.body)
        res.json(c)
}

//STATE
exports.getStates = async (req, res) => {
    const data = await State.find().populate("countryId")
    res.json(data)
}

exports.getStatesByCountry = async (req, res) => {
    const data = await State.find({ countryID: req.param.countryID })
    res.json(data)
}

exports.creatState = async (req, res) => {
    const exits = await State.findOne({
        name: req.body.name,
        countryID: req.body.countryId
    })
    if(exists) return res.status(400).json({ message: "Duplicate state" })

        const s = await State.create(req.body)
        res.json(s)
}

//CITY
exports.getCitiesByState = async (req, res) => {
    const data = await City.find({ stateId: req.params.stateId })
    res.json(data)
}

exports.createCity = async (req, res) => {
    const exists = await City.findOne({
        name: req.body.name,
        stateId: req.body.stateId
    })

    if(exists) return res.status(400).json({ message: "Duplicate city" })

    const c = await City.create(req.body)
    res.json(c)
}