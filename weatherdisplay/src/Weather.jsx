import React,{useEffect,useState} from 'react'
import { useRef } from 'react'
import './App.css'
import search_icon from './assets/search.png'
import clear_icon from './assets/clear.png'
import humidity_icon from './assets/humidity.png'
import windy_icon from './assets/windy.png'
//import all_icons from "https://openweathermap.org/img/wn/10d@2x.png";



function Weather() {
    const inputRef= useRef();
    const[weatherData, setweatherData] =useState(false);
    const api_key = "6e1cc854733180d3970971addc3e2d14";
  const allicons= {
       "01d": clear_icon,
       "01n": clear_icon,

  }
   


    const search =async (city)=>
    {
        if(city==='')
        {
            alert("Please enter a City Name");
            return;
        }
        try{
            const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
            const response=await fetch(url);
            const data = await response.json();
            console.log(data);
            const icons = allicons[data.weather[0].icon] ||clear_icon;
            setweatherData({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                location: data.name,
                icon: icons
            });
        } catch(error) {
            setweatherData('false');
            console.error("Error in retrieving Data");
            console.log(error);


        }
    }
    
   useEffect(() => {
    setweatherData
        
   }, []);

  return (
    <div className='weather'>

        <div className="searchbar">

            <input ref={inputRef} type="text" placeholder="Search" />
     
            <img src={search_icon} alt="Cloudy" width="50px" height="50px" onClick={() =>  search(inputRef.current.value)}/><br></br>
            <br></br>
            <img src={clear_icon} alt="" className='weather-icon'/><br></br>

            <p className='temperature'>{weatherData.temperature}</p>

             <p className='location'>{weatherData.location}</p>

                <div className='weather-data'><br></br>

                <div className='col'>

                <img src={humidity_icon} alt="" /><br></br>

                <div>
                    <p>{weatherData.humidity}%</p>

                    <span>Humidity</span><br></br>

                </div>
            </div>
             <div className='col'>

                <img src={windy_icon} alt="" />

                <div>
                    <p>{weatherData.windSpeed}Kmph</p>

                    <span>Wind Speed</span><br></br>

                </div>
                </div>
        </div>
    </div>
</div>

)}
export default Weather;
