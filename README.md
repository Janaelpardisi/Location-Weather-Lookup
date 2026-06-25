# Weather Forecast Application 🌦️

A Node.js weather application that converts location names into geographic coordinates and retrieves real-time weather data using external APIs.

##  Overview

This application demonstrates the integration of multiple APIs to provide comprehensive weather information. It follows a two-step process:

1. **Geocoding**: Converts a location name (city, country, or address) into geographic coordinates (latitude and longitude) using the Mapbox Geocoding API
2. **Weather Retrieval**: Uses the obtained coordinates to fetch current weather data from WeatherStack API

##  Features

- Location-based weather lookup
- Real-time weather data retrieval
- Temperature and weather conditions
- Error handling for invalid locations or API failures
- Asynchronous callback pattern implementation
- Environment variable configuration for API security

##  Technologies Used

- **Node.js**: JavaScript runtime environment
- **Request**: HTTP client for making API calls
- **dotenv**: Environment variable management
- **Mapbox Geocoding API**: Location to coordinates conversion
- **WeatherStack API**: Weather data provider
- **WeatherAPI**: Alternative weather data provider (optional)

## 📁 Project Structure

```
Weather.node/
├── app.js                  # Main application entry point
├── data/
│   ├── geo.js             # Geocoding module (Mapbox API)
│   ├── forcastcode.js     # Weather forecast module (WeatherStack API)
│   └── forecast.js        # Alternative weather module (WeatherAPI)
├── .env                   # Environment variables (not tracked by git)
├── .env.example           # Example environment variables template
├── .gitignore             # Git ignore rules
├── package.json           # Project dependencies and metadata
└── README.md              # Project documentation
```

##  Installation

### Prerequisites

- Node.js (v12.0 or higher)
- npm (Node Package Manager)
- API keys for Mapbox and WeatherStack

### Setup Steps

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd Weather.node
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create environment configuration**:
   ```bash
   cp .env.example .env
   ```

4. **Configure API keys** in `.env` file:
   ```env
   MAPBOX_TOKEN=your_mapbox_token_here
   WEATHERSTACK_KEY=your_weatherstack_key_here
   WEATHERAPI_KEY=your_weatherapi_key_here
   ```

## 🔑 Obtaining API Keys

### Mapbox Geocoding API
1. Visit [Mapbox Account](https://account.mapbox.com/)
2. Sign up or log in
3. Navigate to Access Tokens
4. Copy your default public token or create a new one

### WeatherStack API
1. Visit [WeatherStack](https://weatherstack.com/)
2. Sign up for a free account
3. Access your dashboard
4. Copy your API access key

### WeatherAPI (Optional)
1. Visit [WeatherAPI](https://www.weatherapi.com/)
2. Create a free account
3. Get your API key from the dashboard

##  Usage

### Running the Application

```bash
node app.js
```

### Example Output

```
data : { longtitude: 31.2357, latitude: 30.0444 }
forecast error : null
forecast data : {
  location: 'Cairo',
  description: 'Partly cloudy',
  temperature: 22
}
```

### Modifying the Location

Edit `app.js` and change the location parameter:

```javascript
geo("london", (error, data) => {
    // ... rest of the code
})
```

##  API Modules

### `data/geo.js`
**Purpose**: Converts location names to geographic coordinates

**API Used**: Mapbox Geocoding API

**Returns**:
```javascript
{
  latitude: Number,
  longtitude: Number
}
```

**Error Handling**:
- Connection failures
- Invalid location names
- API response errors

### `data/forcastcode.js` (Active)
**Purpose**: Retrieves current weather data using WeatherStack

**API Used**: WeatherStack API

**Returns**:
```javascript
{
  location: String,
  description: String,
  temperature: Number
}
```

### `data/forecast.js` (Alternative)
**Purpose**: Alternative weather data provider using WeatherAPI

**Returns**:
```javascript
{
  temperature: Number,
  description: String,
  humidity: Number
}
```

## 🔒 Security

- **API Keys**: Stored securely in `.env` file (excluded from version control)
- **`.gitignore`**: Prevents sensitive data from being committed
- **`.env.example`**: Provides a template without exposing real credentials

 **Important**: Never commit your `.env` file or share your API keys publicly!

##  Error Handling

The application handles various error scenarios:

- **Network Errors**: Connection issues with API services
- **Invalid Input**: Location not found or invalid query
- **API Errors**: Service-specific errors (rate limits, invalid keys)
- **Response Validation**: Empty or malformed API responses

##  Code Flow

```
User Input (Location Name)
        ↓
    geo.js (Geocoding)
        ↓
    Extract Coordinates
        ↓
    forcastcode.js (Weather API)
        ↓
    Display Weather Data
```

##  Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

##  License

This project is licensed under the ISC License.

##  Acknowledgments

- [Mapbox](https://www.mapbox.com/) for Geocoding API
- [WeatherStack](https://weatherstack.com/) for Weather Data API
- [WeatherAPI](https://www.weatherapi.com/) for alternative weather data

## By: Jana Ashraf
