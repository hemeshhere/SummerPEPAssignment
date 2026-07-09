import React, { useState } from 'react'
import WeatherCard from './components/WeatherCard';
import SignUp from './components/SportsEnrollment';
import { FiSearch } from 'react-icons/fi';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Feedback from './pages/Feedback';
import Sports from './pages/Sports';
import Attendance from './pages/Attendance';
const App = () => {
    const [city, setCity]=useState("");
    const [cityName, setCityName]=useState("");
    const [weather, setWeather] = useState(null);
    const fetchWeather = async (latitude, longitude) => {
        try {
            const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,surface_pressure&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`);
            const data = await response.json();
            console.log(data);
            setWeather(data);
        } catch (error) {
            console.log("Error fetching weather:", error);
        }
    };
    const handleSearch = async () => {
        if (!city) return;
        try {
            const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
            const data = await response.json();
            console.log(data);
            if (!data.results) {
                console.log("City not found");
                setWeather(null);
                return;
            }
            const location = data.results[0];
            setCityName(location.name);
            fetchWeather(location.latitude, location.longitude);
        } catch (error) {
            console.log("Error finding city:", error);
        }
    };
  return (
    // <div className="">
    //     <div className="backdrop-blur-xl bg-white/10 shadow-2xl border border-white/10 rounded-3xl p-6 w-full max-w-lg transition-all duration-300">
    //     <h1 className="text-4xl font-black text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400 tracking-tight mb-2 drop-shadow-sm">Weather</h1>
    //     <p className="text-center text-slate-400 font-medium mb-6 text-sm">Explore live weather conditions and forecasts</p>
    //     <div className="flex gap-2 relative group">
    //         <div className="relative flex-1">
    //             <input className="w-full bg-white/5 border border-white/10 placeholder-slate-500 text-white rounded-xl pl-11 pr-4 py-3.5 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all backdrop-blur-md" type="text" placeholder="Search for a city..." value={city} onChange={(e)=>{setCity(e.target.value);}} onKeyDown={(e) => e.key === 'Enter' && handleSearch()}/>
    //             <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg group-focus-within:text-blue-400 transition-colors" />
    //         </div>
    //         <button className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-500/20 active:scale-95 transition-all duration-150" onClick={handleSearch}>Search</button>
    //     </div>
    //     {weather && (
    //         <WeatherCard city={cityName} weather={weather}/>
    //     )}
    //     </div>
    //     <SignUp/>
    // </div>

    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/feedback' element={<Feedback/>} />
            <Route path='/attendance' element={<Attendance/>} />
            <Route path='/sports-enrollment' element={<Sports/>} />
        </Routes>
    </BrowserRouter>
    


  );
}
export default App;