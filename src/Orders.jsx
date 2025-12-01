import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Table from 'react-bootstrap/Table';
import { confirmOrderAPI, getOrderAPI } from './AllApi';


function Orders() {
    const navigate = useNavigate()
   const  handleLogout=()=>{
    sessionStorage.clear()
    navigate('/')
    
 }

const [orders,setorders] = useState([])


  const handleConfirm=async(id)=>{
           const token = sessionStorage.getItem("token")
      
         if(token){
                const reqHeader={
              "content-type" : "application/json",
               "authorization": `Bearer ${token}`
          }
          try {
              
            const result = await confirmOrderAPI(id,reqHeader);
            console.log(result);
                  setorders((prev) =>
        prev.map((p) =>
          p._id === id ? { ...p, status: "confirmed" } : p
        )
      )
      getAllOrder()

          
          } catch (err) {
            console.log(err);
          }
         }
    }

  const getAllOrder=async()=>{
        const token = sessionStorage.getItem("token")
        if(token){
          const reqHeader = {
            "content-type":"application/json",
            "authorization":`Bearer ${token}`
          }
              try{
      const result=await getOrderAPI(reqHeader)
      console.log("get order",result);
      setorders(result.data)
      
    }
    catch(err){
      console.log(err);
      
    }
        }

  }
   useEffect(() => {
   getAllOrder()
   }, [])


   
  return (
<div style={{ width: "100%", minHeight: "100vh", overflowX: "hidden" }}>


        <div  style={{
    width: "100%",
     backgroundColor: "#F8F9FC",
        boxShadow: "0 1px 6px rgba(6, 6, 6, 0.1)",
    padding: "16px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "end",
    gap: "16px",
    position: "relative",
    flexWrap: "wrap"}}>

 <button
        onClick={handleLogout}
        style={{
          background: "none",
          color: "#0A84FF",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          float: "right",
          fontFamily:"lora"
        }}
      >
        Logout<i class="fa-solid fa-arrow-right-from-bracket"></i>
      </button>
        </div>
     <div style={{ padding: "40px" }}>
      <h1 className='text-center' style={{fontFamily:"playfair display",color:"#234"}}>Orders</h1>

    

    <div className='d-flex justify-content-end'>
        <Link to="/admin">
              <button
                style={{
                  background: "#0A84FF",
                  color: "white",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "8px",
                  marginBottom: "20px",
                  fontFamily:"lora"
                }}
              >
                 View Products
              </button>
            </Link>
    </div>
<div style={{ width: "100%", overflowX: "auto", padding: "20px" }}>
{orders?.length>0 ?  <Table bordered hover className="admin-table">
    <thead>
      <tr>
     
        <th>Name</th>
        <th>Contact info</th>
        <th>Address</th>
        <th>Country</th>
        <th>Product</th>
        <th>Quantity</th>
        <th>Price</th>
        <th>Date</th>
        <th>Confirm Order</th>
      </tr>
    </thead>

    <tbody>

   {orders.map((od)=>(
  <tr>
       
        <td>{od.Fname}</td>
        <td>
        {od.phone}
        </td>
        <td>{od.address}</td>
         <td>{od.country}</td>

        <td style={{color:"rgba(34, 36, 68, 1)",fontSize:"0.9rem"}}>
        {od.productName}
        </td>
        <td style={{color:"rgba(34, 36, 68, 1)",fontSize:"0.9rem"}}>
        {od.quant}
        </td>
          <td style={{color:"rgba(34, 36, 68, 1)",fontSize:"0.9rem"}}>
       $ {od.total}
        </td>
          <td style={{color:"rgba(34, 36, 68, 1)",fontSize:"0.9rem"}}>
    { new Date(od.createdAt).toLocaleString()}

        </td>
        <td>
           {od.status=="ordered" ? <button
            onClick={()=>handleConfirm(od._id)}
             className='btn border border-warning text-warning'>Confirm</button>:
             <p className='text-center text-success'><i class="fa-solid fa-check"></i>Confirmed</p>
             }
        </td>


       
      </tr>
   )) }
    </tbody>
  </Table>:
  <p className='text-center' style={{fontFamily:"lora"}}>No Products added yet</p>
}
</div>


    </div>


    </div>
  )
}

export default Orders