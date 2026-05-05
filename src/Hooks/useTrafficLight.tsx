import { useEffect, useState } from "react";

const colors ={
red: 'bg-red-500 animate-pulse',
yellow: 'bg-yellow-500 animate-pulse',
green: 'bg-green-500 animate-pulse',
}

type TrafficLightColor = keyof typeof colors

export const useTrafficLight =()=>{

    const [light, setligth]=useState<TrafficLightColor>('red');
const [countDown, setCountDown]=useState(5);
//! COUNTDOWN EFFECT
useEffect(()=>{
  if (countDown===0)return(console.log('Finalizo el intervalo'));
  console.log({countDown})

const intervalId = setInterval(() => {setCountDown(prev =>prev - 1)}, 1000);
  return()=>{clearInterval(intervalId);
  }
  },[countDown])
//! ChangeColorEffect
useEffect(()=>{
  
  if(countDown>0)return;
  setCountDown(5);
if(light === 'red'){
  setligth('green');
  return;
}
if(light==='yellow'){
setligth('red');
return
}
if(light==='green'){
  setligth('yellow');
  return;

}

},[countDown, light])





return{
  //! Props
  countDown,
  light,
  colors,
  //! percentage
  percentage: (countDown/5) * 100,
  greenLight: light==="green" ? colors.green : 'bg-gray-500',
  redLight: light==="red" ? colors.red : 'bg-gray-500',
  yellowLight: light==="yellow" ? colors.yellow : 'bg-gray-500',
};


}
