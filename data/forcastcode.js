const request = require('request');
require('dotenv').config();

const forcast = (latitude, longtitude, callback) => {
    const forcasturl = "http://api.weatherstack.com/current?access_key=" + process.env.WEATHERSTACK_KEY + "&query=" + latitude + "," + longtitude;
    
    request({ url: forcasturl, json: true }, (error, response) => {
        if (error) {
            callback("unable to connect weather api service", undefined);
        } else if (response.body.error) {
            callback(response.body.error.info, undefined);
        } else {
            callback(undefined, {
                location: response.body.location.name,
                description: response.body.current.weather_descriptions[0],
                temperature: response.body.current.temperature
            });
        }
    });
};

module.exports = forcast;