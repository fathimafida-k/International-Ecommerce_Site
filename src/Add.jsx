import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { addProductAPI } from './AllApi';

function Add() {

       const navigate = useNavigate()
       const[productdetails,setproductdetails]=useState({Pname:"",description:"",desc:"",brand:"",price:0, stock:0,color:"",size:"",material:"",
category:"",badge:"",image:""})
console.log(productdetails);



   const[preview,setpreview]=useState("")
useEffect(() => {
 
  
   if(productdetails.image){
     setpreview(URL.createObjectURL(productdetails.image))
   }
   else{
    setpreview("")
   }
 
}, [productdetails.image])

 const handleCancel=()=>{
    setproductdetails({Pname:"",description:"",brand:"",price:0, stock:0,color:"",size:"",material:"",
category:"",badge:"",image:""})
 }     
// // Api call fn
const handleUpload = async () => {
    console.log("Button clicked!");

    const {
        Pname,
        description,
        brand,
        price,
        stock,
        color,
        size,
        material,
        ingredient,
        quantity,
        category,
        badge,
        image
    } = productdetails;

    // Check required fields only
    if (
        Pname &&
        description &&
        brand &&
        Number(price) > 0 &&
        Number(stock) >= 0 &&
        category &&
        image
    ) {
        const reqBody = new FormData();
        reqBody.append("Pname", Pname);
        reqBody.append("description", description);
        reqBody.append("brand", brand);
        reqBody.append("price", price);
        reqBody.append("stock", stock);
        if (color) reqBody.append("color", color);
        if (size) reqBody.append("size", size);
        if (material) reqBody.append("material", material);
        if (ingredient) reqBody.append("ingredient", ingredient);
        if (quantity) reqBody.append("quantity", quantity);
        reqBody.append("category", category);
        if (badge) reqBody.append("badge", badge);
        reqBody.append("image", image);

        const token = sessionStorage.getItem("token");
        if (token) {
            const reqHeader = {
                "Content-Type": "multipart/form-data",
                "Authorization": `Bearer ${token}`
            };

            try {
                const result = await addProductAPI(reqBody, reqHeader);
                console.log("added", result);
                if (result.status === 200) {
                    navigate('/admin');
                    toast.success("Product added successfully");
                    setproductdetails({
                        Pname: "",
                        description: "",
                        brand: "",
                        price: 0,
                        stock: 0,
                        color: "",
                        size: "",
                        material: "",
                        ingredient: "",
                        quantity: "",
                        category: "",
                        badge: "",
                        image: ""
                    });
                } else {
                    toast.error(result.response?.data || "Error adding product");
                }
            } catch (err) {
                console.log(err);
                toast.error("Something went wrong while adding product");
            }
        }
    } else {
        toast.warning("Please enter all required fields");
    }
};

    const categorySpecs = {
  "Electronics Gadgets": ["color"],
  "Fashion": ["color", "size", "material"],
  "Beauty_PersonalCare": ["Ingredients","quantity"],
  "Home_Kitchen": ["material", "size"],
  "Fitness_Health": ["size", "material"],
  "Toys_Kids": ["color"],
  "Travel_Accessories": ["material","color"],
  "Lifestyle_Hobbies": ["color", "size", "material"]
};
  return (
<div style={{ backgroundColor: "#F7F9FC", minHeight: "100vh" }}>
  <div
    className="container p-4"
    style={{
      maxWidth: "900px",
      background: "white",
      borderRadius: "16px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
    }}
  >
    <h2
      className="text-center mb-4"
      style={{ fontFamily: "Inter", fontWeight: 600, color: "#0F172A" }}
    >
      Add New Product
    </h2>

    <form>
      {/* Grid layout */}
      <div className="row">

        <div className="col-md-6">
          <label className="form-label fw-semibold">Product Name</label>
          <input
            onChange={(e) =>
              setproductdetails({ ...productdetails, Pname: e.target.value })
            }
            className="form-control mb-3 custom-input"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">Brand</label>
          <input
            onChange={(e) =>
              setproductdetails({ ...productdetails, brand: e.target.value })
            }
            className="form-control mb-3 custom-input"
          />
        </div>

        <div className="col-12">
          <label className="form-label fw-semibold">Detailed Description</label>
          <textarea
            onChange={(e) =>
              setproductdetails({...productdetails, description: e.target.value})
            }
            className="form-control mb-3 custom-textarea"
            rows="3"
          />
        </div>

      

        {/* Category */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Category</label>
          <select
            onChange={(e) =>
              setproductdetails({ ...productdetails, category: e.target.value })
            }
            className="form-control mb-3 custom-input"
          >
            <option value="">Select Category</option>
            <option value="Electronics Gadgets">Electronics Gadgets</option>
            <option value="Fashion">Fashion</option>
            <option value="Beauty_PersonalCare">Beauty & PersonalCare</option>
            <option value="Home_Kitchen">Home & Kitchen</option>
            <option value="Fitness_Health">Fitness & Health</option>
            <option value="Toys_Kids">Toys & Kids</option>
              <option value="Travel_Accessories">Travel & Accessories</option>
            <option value="Lifestyle_Hobbies">Lifestyle & Hobbies</option>
          
          </select>
        </div>

        {/* Badge */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Badge</label>
          <select
            onChange={(e) =>
              setproductdetails({ ...productdetails, badge: e.target.value })
            }
            className="form-control mb-3 custom-input"
          >
            <option hidden>Select</option>
            <option value="New Arrival">New Arrival</option>
            <option value="Best Seller">Best Seller</option>
            <option value="Featured">Featured</option>
              <option value="Trending">Trending</option>
            <option value="none">No Badge</option>
          </select>
        </div>

        {/* Price / Stock */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Price (USD)</label>
          <input
            onChange={(e) =>
              setproductdetails({ ...productdetails, price: e.target.value })
            }
            type="number"
            className="form-control mb-3 custom-input"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">Stock Quantity</label>
          <input
            onChange={(e) =>
              setproductdetails({ ...productdetails, stock: e.target.value })
            }
            type="number"
            className="form-control mb-3 custom-input"
          />
        </div>

        {/* Color */}
    {/* Color */}
{categorySpecs[productdetails.category]?.includes("color") && (
  <div className="col-md-6">
    <label className="form-label fw-semibold">Color</label>
    <input
      onChange={(e) =>
        setproductdetails({ ...productdetails, color: e.target.value })
      }
      placeholder="Red, Blue, Black..."
      className="form-control mb-3 custom-input"
    />
  </div>
)}

{/* Size */}
{categorySpecs[productdetails.category]?.includes("size") && (
  <div className="col-md-6">
    <label className="form-label fw-semibold">Size</label>
    <input
      onChange={(e) =>
        setproductdetails({ ...productdetails, size: e.target.value })
      }
      placeholder="S, M, L, XL"
      className="form-control mb-3 custom-input"
    />
  </div>
)}

{categorySpecs[productdetails.category]?.includes("Ingredients") && (
  <div className="col-md-6">
    <label className="form-label fw-semibold">Ingredients</label>
    <textarea
      onChange={(e) =>
        setproductdetails({ ...productdetails, ingredients: e.target.value })
      }
      placeholder="Ingredients list"
      className="form-control mb-3 custom-input"
    ></textarea>
  </div>
)}

{categorySpecs[productdetails.category]?.includes("quantity") && (
  <div className="col-md-6">
    <label className="form-label fw-semibold">Quantity</label>
    <input
      onChange={(e) =>
        setproductdetails({ ...productdetails, size: e.target.value })
      }
      placeholder="quantity in ml"
      className="form-control mb-3 custom-input"
    />
  </div>
)}

{/* Material */}
{categorySpecs[productdetails.category]?.includes("material") && (
  <div className="col-md-6">
    <label className="form-label fw-semibold">Material</label>
    <input
      onChange={(e) =>
        setproductdetails({ ...productdetails, material: e.target.value })
      }
      className="form-control mb-3 custom-input"
    />
  </div>
)}

        {/* Image Upload */}
         <label>Product Image</label>
      <label
  htmlFor="chooseFile"
  className="d-flex justify-content-center align-items-center border rounded"
  style={{
    width: "100px",
    height: "100px",
    cursor: "pointer",
    backgroundColor: "#f8f9fa",
    overflow: "hidden",
  }}
>
  {preview ? (
    <img
      src={preview}
      alt="Preview"
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  ) : (
    <span style={{ fontSize: "2rem", color: "#888" }}>+</span>
  )}
</label>
<input
  onChange={(e) =>
    setproductdetails({ ...productdetails, image: e.target.files[0] })
  }
  id="chooseFile"
  type="file"
  style={{ display: "none" }}
/>
 {/* image sec end */}
      </div>
     

      {/* Buttons */}
      <div className="d-flex justify-content-between mt-4">
        <button
          onClick={handleUpload}
          type="button"
          className="btn px-4 py-2 text-light fw-bold"
          style={{
            backgroundColor: "#1A73E8",
            borderRadius: "8px",
            fontFamily: "Inter",
          }}
        >
          Add Product
        </button>

        <button
          onClick={handleCancel}
          className="btn px-4 py-2 text-light fw-bold"
          style={{
            backgroundColor: "#6B7280",
            borderRadius: "8px",
            fontFamily: "Inter",
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
</div>

  )
}

export default Add