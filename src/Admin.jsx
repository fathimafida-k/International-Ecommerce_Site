import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Table from 'react-bootstrap/Table';
import {  deleteProductAPI, getProductAPI } from './AllApi';
import SERVER_URL from './SERVER_URL';


function Admin() {
    const navigate = useNavigate()
   const  handleLogout=()=>{
    sessionStorage.clear()
    navigate('/')
    
 }
const [Product,setProduct] = useState([])

  const getAllProduct=async()=>{
    try{
      const result=await getProductAPI("")
      console.log("get data",result);
      setProduct(result.data)
      
    }
    catch(err){
      console.log(err);
      
    }
  }
   useEffect(() => {
   getAllProduct()
   }, [])

   const deleteProduct=async(id)=>{
      const token = sessionStorage.getItem("token")
        if(token){
      const reqHeader={
        "content-type" : "application/json",
         "authorization": `Bearer ${token}`
    }
    try{
      const result=await deleteProductAPI(id,reqHeader)
      console.log("deleted",result);
      if (result.status==200) {
         getAllProduct()      
      }
      

    }
    catch(err){
      console.log();
      
    }
  }
  }
   
  return (
<div style={{ width: "100%", minHeight: "100vh", overflowX: "hidden" }}>


        <div  style={{
    width: "100%",
     backgroundColor: "#F5F7FB",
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
      <h1 className='text-center' style={{fontFamily:"playfair display",color:"#111827"}}>Admin Dashboard</h1>

    

    <div className='d-flex justify-content-between'>
          <Link to="/add">
        <button
          style={{
            background: "white",
            color: "#0A84FF",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            marginBottom: "20px",
            fontFamily:"lora"
          }}
        >
          <i class="fa-solid fa-plus"></i> Add Product
        </button>
      </Link>
        <Link to="/orders">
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
           View Orders
        </button>
      </Link>
    </div>
<div style={{ width: "100%", overflowX: "auto", padding: "20px" }}>
{Product.length>0 ?<Table bordered hover className="admin-table">
    <thead>
      <tr>
        <th>#</th>
        <th>Product</th>
        <th>Image</th>
        <th>Price</th>
        <th>View Details</th>
        <th>Delete</th>
      </tr>
    </thead>

    <tbody>


{Product.map((pro,index)=>(
<tr>
        <td>{index+1}</td>
        <td>{pro.Pname}</td>
        <td>
          <img
             src={`${SERVER_URL}/uploads/${pro.image}`}
            style={{ width: "60px", height: "60px", borderRadius: "8px" }}
          />
        </td>
        <td>  <td>
           ${pro.price} </td></td>
  <td>   <div className='d-flex justify-content-center'>
    <Link to={`/product/${pro._id}`} className='btn'  style={{
        border:"1px solid #0A84FF ",
          color: "#0A84FF",
          borderRadius: "50%",
          fontFamily:"lora"
        }}>View</Link></div></td>
       

        <td style={{fontSize:"1.3rem"}} className="text-danger">
         <button
         onClick={()=>deleteProduct(pro._id)}
          className='btn text-danger'> <i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>
))  
}
    </tbody>
  </Table>:
  <p className='text-center' style={{fontFamily:"lora"}}>No Products added yet</p>}
</div>


    </div>


    </div>
  )
}

export default Admin