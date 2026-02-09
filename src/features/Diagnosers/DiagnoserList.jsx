import React, { useEffect, useState } from 'react';
import axios from "axios"

const DiagnoserList = () => {

    const [diagnoser, setDiagnoser] = useState()
    useEffect(() => {
        axios.get('https://localhost:7082/Diagnosers/ReadAll').then(res => {
            const d = res.data
            setDiagnoser([...d]);
            console.log(diagnoser);
        })
    }, [])


    return (
        <div>
           
            {diagnoser?.map(d =>
                <div>
                    <p>{d.name}😖💗🍭</p>
                    <p>{d.mail}</p>
                    <p>{d.phone}</p>
                    <p>{d.available}</p>
             <button onClick={()=>{Dalete()}}>למחיקת המאבחנת</button>
                </div>
            )}
        </div>
    )


}
export default DiagnoserList;
