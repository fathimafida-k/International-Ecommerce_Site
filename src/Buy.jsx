import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getOneProductAPI, newOrderAPI } from "./AllApi";
import { toast } from "react-toastify";

function Buy() {

   const {id} = useParams()
     const naviagate = useNavigate()
     const [product,setproduct] = useState([])
     let [quantity,setQuantity] = useState(1)
     const [order,setOrder] = useState({ Fname:"",productID:"",productName:"",country:"",phone:"", address:"",
quant:"",total:"",pay:""})
     console.log("order",order);
     
     console.log(product);
     
    
        
         useEffect(() => {
            getProductDetails()
         }, [])
         
         const getProductDetails=async()=>{
              try{
         
              const result=await getOneProductAPI(id)
              console.log("get",result);
              if(result.status==200){
           setproduct(result.data)
              }
          
               
              }
              catch(err){
                console.log(err);
                
              }
           }
           useEffect(() => {
  if (product?.price) {
    setOrder(prev => ({
      ...prev,
      total: product.price * quantity,
      quant: quantity,
      productID: product._id,
      productName: product.Pname
    }));
  }
}, [product, quantity]);

  const handleOrder=async()=>{
       console.log("Button clicked!"); 
  
        const{Fname,productID,productName,phone, address,
quant,total,pay,country}= order
  
     if(Fname && productID && productName && phone && Number(quant) > 0 && Number(total) >0  && address && pay && country){
  
          //api
  
          //reqbody
          const reqBody = new FormData()
          reqBody.append("Fname",Fname)
          reqBody.append("productID",productID)
          reqBody.append("productName",productName)
          reqBody.append("phone",phone)
          reqBody.append("quant",quant)
          reqBody.append("total",total)
          reqBody.append("address",address)
          reqBody.append("pay",pay)
          reqBody.append("country",country)
  
  
          
          //reqheader
          const token = sessionStorage.getItem("token")
          if(token){
            const reqHeader = {
              "content-type":"application/json",
              "authorization":`Bearer ${token}`
            }
            try{
       const result = await newOrderAPI(reqBody,reqHeader)
       console.log("order added",result);
       if(result.status==200){
         naviagate(`/product/${product?._id}`)
        toast.success("Order Placed Successfully")
       
  
       }
       else{
        toast.error(result.response.data)
       }
       
       
            }
            catch(err){
              console.log(err);
              
  
            }
          }
        }
        else{
          toast.warning("Please enter the field completely")
        }
      }
   

  return (
    <div style={{ maxWidth: "900px", margin: "3rem auto", padding: "1rem" }}>
      
      
      <h2 style={{
        fontFamily: "Playfair Display",
        marginBottom: "1rem",
        color: "#0A1A36",
        textAlign: "center"
      }}>
       Place your Order
      </h2>

      <div  style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
          padding: "0 0.5rem",
        
          maxWidth: "100%",}}>
    <style>
          {`
            @media (max-width: 768px) {
              div[style*='grid-template-columns'] {
                grid-template-columns: 1fr !important;
              }
            }
          `}
        </style>
       
        <div style={{
          background: "#f8f9fa",
          padding: "1.5rem",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.08)"
        }}>
          <h4 style={{ fontFamily: "Inter", marginBottom: "1rem" }}>Order Summary</h4>

          <div>
            <p style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
              <strong>Product:</strong> {product.Pname}
            </p>
            <p style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
              <strong>Price:</strong> $ {product.price}
            </p>
            <p style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
              <strong>Quantity:</strong><button onClick={()=>setQuantity(val=>val-1)}
               className="btn"><i class="fa-solid fa-minus"></i></button>{quantity}<button 
             onClick={()=>setQuantity(val=>val+1)}
               className="btn"><i class="fa-solid fa-plus"></i></button>
            </p>
            <hr />
            <p style={{ fontSize: "1.1rem", fontWeight: "600" }}>
              Total: $ {product.price*quantity}
            </p>
          </div>

          <select 
  className="form-control"
     onChange={(e)=>setOrder({...order,pay:e.target.value})}
>
  <option value="">Select Payment Method</option>
  <option value="credit">Credit/Debit Card (Visa, Mastercard)</option>
  <option value="paypal">PayPal</option>
   <option value="stripe">Stripe</option>
    <option value="gpay">Apple Pay/Google Pay</option>
</select>

        </div>

      
        <div style={{
          background: "#f8f9fa",
          padding: "1.5rem",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.08)"
        }}>
          <h4 style={{ fontFamily: "Inter", marginBottom: "1rem" }}>Delivery Information</h4>

          <div>
            <label style={{ display: "block", fontSize: "0.9rem", marginBottom: "0.2rem" }}>
              Full Name
            </label>
            <input
            onChange={(e)=>setOrder({...order,Fname:e.target.value})}
             type="text" className="form-control" placeholder="Enter your name" />
     <label style={{ display: "block", fontSize: "0.9rem", marginBottom: "0.2rem" }}>
              Your Country
            </label>
             <select
          
             
            onChange={(e)=>setOrder({...order,country:e.target.value})}
            className="form-control mb-3 custom-input"
          >
            <option hidden>Select</option>
            <option value="USA">USA</option>
            <option value="India">India</option>
            <option value="Japan">Japan</option>
              <option value="Australia">Australia</option>
            <option value="Pakistan">Pakistan</option>
          </select>

            <label style={{ display: "block", fontSize: "0.9rem", marginTop: "1rem" }}>
              Address
            </label>
            <textarea 
               onChange={(e)=>setOrder({...order,address:e.target.value})}
            className="form-control" placeholder="Enter your address"></textarea>

            <label 
            style={{ display: "block", fontSize: "0.9rem", marginTop: "1rem" }}>
              Phone Number
            </label>
            <input
               onChange={(e)=>setOrder({...order,phone:e.target.value})}
            type="text" className="form-control" placeholder="Enter phone number" />

            <button
             onClick={handleOrder}
             style={{
              marginTop: "1.5rem",
              width: "100%",
              background: "#1d09a1ff",
              color: "#fff",
              border: "none",
              padding: "0.8rem",
              fontSize: "1rem",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "600"
            }}>
              Place Order
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Buy;
