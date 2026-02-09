import React, { useEffect, useState } from 'react';
import axios from "axios"

const CustomersList = () => {

    const [customers, setCustomers] = useState()
    useEffect(() => {
        axios.get('https://localhost:7082/Customers/ReadAll').then(res => {
            const d = res.data
            setCustomers([...d]);
            console.log(customers);
        })
    }, [])

    // function type(c){
    //     axios.post('https://localhost:7082/Customers/Type').then((res,req)=>{
    //         req=c;
    //         return res.data;
    //     })
    // }
    // function fun () {
    //     console.log("kkkkkkkkkkkkkk");
        
    //     axios.get('https://localhost:7082/Customers/ReadAll').then(res => {
    //         const d = res.data
    //         setCustomers([...d]);
    //         console.log(customers);
    //     })
    // }

    return (

        <div>
            {/* <button onClick={()=>{fun()}}></button> */}

            {customers?.map(c =>
                <div>
                    <p>{c.name}😖💗🍭</p>
                    <p>{c.mail}</p>
                    <p>{c.phone}</p>
                    {/* <p>{type(c)}</p> */}
                </div>
            )}
        </div>
    )


}
export default CustomersList;
