import { useEffect, useState } from "react"

const Temporizador = () => {
    
    const [second, setSecond] = useState(60)
    const [minute, setMinute] = useState(60)
    const [hour, setHour] = useState(24)
    useEffect (() => {
        const intervalo = setInterval(() => {
            setSecond(prev => prev -1)
        }, 1000)
        return () => {
            clearInterval(intervalo)
        }
    }, [])

    useEffect(()=>{
        if( second === 0){
            setSecond(60)
            setMinute (prev => prev -1)
        }
        if (minute === 0){
            setMinute(60)
            setHour (prev => prev -1)
        }
    }, [second, minute])

    return (
        <div className="Temporizador">
            <div>{second} seg</div>
            <div>{minute} min</div>
            <div>{hour} h</div>
        </div>
    )
}

export default Temporizador