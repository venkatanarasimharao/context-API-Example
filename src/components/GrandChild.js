import React, { useContext } from 'react'
import DataContext from './DataContext'

const GrandChild = () => {
    const data = useContext(DataContext)
 return(
    <>
    <h1>This is a GrandChild</h1>
    <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead style={{ backgroundColor: "#f2f2f2" }}>
            <tr>
                <th style={{ border: "1px solid #333", padding: "8px 12px" }}>Id</th>
                <th style={{ border: "1px solid #333", padding: "8px 12px" }}>Title</th>
                <th style={{ border: "1px solid #333", padding: "8px 12px" }}>Body</th>
            </tr>
        </thead>
        <tbody>
            {
             data.map((item) => (
                <tr key={item?.id}>
                    <td style={{ border: "1px solid #333", padding: "8px 12px" }}>{item?.id}</td>
                    <td style={{ border: "1px solid #333", padding: "8px 12px" }}>{item?.title}</td>
                    <td style={{ border: "1px solid #333", padding: "8px 12px" }}>{item?.body}</td>
                </tr>
             ))   
            }
        </tbody>
    </table>
    </>
 )
}

export default GrandChild