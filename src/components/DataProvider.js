import React, {useState, useEffect} from 'react'
import DataContext from './DataContext'

const DataProvider = ({children}) => {
    const [data, setData] = useState([]);
    useEffect(() => {
     const fetchData = async () => {
        try{
            const res = await fetch('https://jsonplaceholder.typicode.com/posts')
            const data = await res.json()
            setData(data)
        }catch(err){
            console.log(err)
        }
     }
     fetchData();
    }, [])
 return(
    <DataContext.Provider value={data}>
       {children}
    </DataContext.Provider>
 )
}
export default DataProvider