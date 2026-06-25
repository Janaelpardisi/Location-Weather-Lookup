const request = require('request');
require('dotenv').config();

const geo = (address , callback) => {
    const geourl = "https://api.mapbox.com/geocoding/v5/mapbox.places/" + address + ".json?access_token=" + process.env.MAPBOX_TOKEN

    request ({url : geourl , json : true} , (error , response) => {
        if (error){
            callback ("unable to connect geocode service" , undefined)
        }else if (response.body.message)  {
            callback (response.body.message , undefined )
        } else if (response.body.features.length == 0) {
             callback("Unable to find location" , undefined)
        } else {

            callback(undefined , {
                 longtitude : response.body.features[0].center[0],
                 latitude : response.body.features[0].center[1]
            })
        }
    })
}

module.exports = geo