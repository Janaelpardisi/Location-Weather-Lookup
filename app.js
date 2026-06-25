const geo = require("./data/geo")
const forecast = require("./data/forcastcode")

geo("egypt" , (error , data) => {
    if (error) {
        console.log("error : " , error)
    } else {
        console.log("data : " , data)
        
        // Call forecast after geo completes
        forecast(data.latitude , data.longtitude , (error , forecastData) => {
            console.log("forecast error : " , error)
            console.log("forecast data : " , forecastData)
        })
    }
})