import{useEffect, useState} from "react"
function useCurrencyInfo(currency){
    const [data,setdata]=useState({})
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@2024-06-01/latest/currencies/usd.json
`)
        .then((res)=>res.json())
        .then((res)=>setdata(res[currency]))
        .catch((error)=>{
            console.log("There is an eror in fetching the data");
        })
        console.log(data);
    },[currency])
    console.log(data)
    return data
}
export default useCurrencyInfo;