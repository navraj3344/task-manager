const express = require("express")
const router = express.Router()
const ctrl = require("../controllers/locationController")

//Country Routes
router.get("/Country/GetList", ctrl.getCountries)
router.post("/Country/Insert", ctrl.createCountry)

//State Routes
router.get("/State/GetList", ctrl.getStates)
router.get("/State/GetByCountry/:countryId", ctrl.getStatesByCountry)
router.post("/State/Insert", ctrl.creatState)

//City Routes
router.get("/City/GetByState/:stateId", ctrl.getCitiesByState)
router.post("/City/Insert", ctrl.createCity)

module.exports = router