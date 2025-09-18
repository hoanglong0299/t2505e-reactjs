import { Button } from "react-bootstrap";
import { useEffect,useState } from "react";
import { wait } from "@testing-library/user-event/dist/utils";

function Home (){
    const [city,setCity] = useState("Hanoi");
    const[weather,setWeather]= useState({
        main: {temp:0,humidity:0},
        wind: {speed:0},
        weather:[{description:"",icon:"01d"}] 
    });
    // const changeCity = ()=> {
    //     setCity("saigon");
    // }
    // const setHN =()=>{
    //     setCity("Hanoi");
    // }
    // const changeNY =()=>{
    //     setCity("New York");
    // }
    // const changeLA =()=>{
    //     setCity("Los Angeles");
    // }
    useEffect(()=>{
        console.log("Thành phố thay đổi: ",city);
        getWeather();
    },[city]);
    const getWeather = async()=>{
        try{
            const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=09a71427c59d38d6a34f89b47d75975c&units=metric`;
            const rs = await fetch(url);
            const data = await rs.json();
            setCity(data.name);
            setWeather(data);
        }catch(error){
        }
    }
    useEffect(()=>{
        console.log("Component change");
        getWeather();
    },[]);
    return (
        <div>
            <h1>Thời tiết tại {city}</h1>
            <h2>Nhiệt độ: {weather.main.temp} độ C</h2>
            <h2>Độ ẩm {weather.main.humidity}</h2>
            <h2> Trạng thái: {weather.weather[0].description}</h2>
            <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt = "sunny"/>
            <Button onClick ={()=>setCity("saigon")} variant="primary">HCM</Button>
            <Button onClick ={()=>setCity("hanoi")} variant="primary">HN</Button>
            <Button onClick ={()=>setCity("london")} variant="primary">London</Button>
            <Button onClick ={()=>setCity("tokyo")} variant="primary">Tokyo</Button>
        </div>
    )
};
export default Home;