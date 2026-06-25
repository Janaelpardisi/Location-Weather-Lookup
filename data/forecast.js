const request = require('request');
require('dotenv').config();

const forecast = (latitude, longitude, callback) => {
    const forecastUrl = "https://api.weatherapi.com/v1/current.json?key=" + process.env.WEATHERAPI_KEY + "&q=" + latitude + "," + longitude;

    request({ url: forecastUrl, json: true }, (error, response) => {
        if (error) {
            callback("unable to connect forecast service", undefined);
        } else if (response.body.error) {
            callback(response.body.error.message, undefined);
        } else {
            callback(undefined, {
                temperature: response.body.current.temp_c,
                description: response.body.current.condition.text,
                humidity: response.body.current.humidity
            });
        }
    });
};

module.exports = forecast;
