import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Header from "./Header";
import { getOneProductAPI } from "./AllApi";
import SERVER_URL from "./SERVER_URL";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});

  useEffect(() => {
    getProductDetails();
  }, []);

  const getProductDetails = async () => {
    try {
      const result = await getOneProductAPI(id);
      if (result.status === 200) {
        setProduct(result.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleOrderClick = () => {
    const token = sessionStorage.getItem("token");
    if (token) {
      navigate(`/order/${product._id}`);
    } else {
      navigate("/login", { state: { from: `/order/${product._id}` } });
    }
  };

  return (
    <>
      <Header />

      <div
        className="container"
        style={{
          marginTop: "8rem",
          paddingBottom: "3rem",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div className="row g-5">

          <div className="col-lg-6 d-flex justify-content-center">
            <div
              style={{
                width: "100%",
               
                borderRadius: "12px",
                overflow: "hidden",
                background: "#fff",
                boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                padding: "15px",
              }}
            >
              <img
                src={`${SERVER_URL}/uploads/${product.image}`}
                alt=""
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "10px",
                  objectFit: "cover",
                  transition: "0.3s",
                  cursor: "zoom-in",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          </div>

      
          <div className="col-lg-6">

            <h1
              style={{
                fontSize: "2rem",
                fontWeight: "700",
                color: "#1d1d1f",
                marginBottom: "10px",
                fontFamily: "Poppins",
              }}
            >
              {product.Pname}
            </h1>

              {product?.badge !== "none" && (
  <span
    style={{
      position: "absolute",
      top: "10px",
      left: "10px",
      padding: "5px 12px",
      background: product?.badge === "New Arrival" 
                  ? "#14418eff"  
                  : product?.badge === "Best Seller" 
                  ? "#9e3131ff"  
                  : product?.badge === "Featured" 
                  ? "#FF9800"  
                  : product?.badge === "Trending" && "#1e1e1dff"  ,
      color: "white",
      borderRadius: "8px",
      fontSize: "0.75rem",
      fontWeight: "600",
      textTransform: "capitalize"
    }}
  >
    {product?.badge}
  </span>
)}

         
            <div style={{ marginTop: "20px" }}>
              <h2
                style={{
                  color: "#181616ff",
                  fontWeight: "700",
                  fontSize: "2rem",
                  marginBottom: "5px",
                }}
              >
                ${product.price}
              </h2>
              <p style={{ color: "#868585ff", fontSize: "0.9rem" }}>
                Inclusive of all taxes
              </p>

              {/* STOCK */}
              <p
                style={{
                  color: product.stock > 0 ? "#2a5e9dff" : "red",
                  fontWeight: "600",
                  fontSize: "1rem",
                  marginTop: "5px",
                }}
              >
                {product.stock > 0
                  ? `In Stock –  (${product.stock} available)`
                  : "Out of Stock"}
              </p>
            </div>

            {/* DESCRIPTION */}
            <div style={{ marginTop: "25px" }}>
              <h4 style={{ fontSize: "1.1rem", fontWeight: "600" }}>Description</h4>
              <p
                style={{
                  marginTop: "10px",
                  color: "#444",
                  lineHeight: "1.7",
                  fontSize: "0.95rem",
                }}
              >
                {product.description}
              </p>
            </div>

           
           <div style={{ marginTop: "25px" }}>
  <h4 style={{ fontSize: "1.1rem", fontWeight: "600" }}>Specifications</h4>

  <table style={{ width: "100%", marginTop: "10px" }}>
    <tbody>
      {[
        ["Brand", product.brand],
        ["Color", product.color],
        ["Size", product.size],
        ["Material", product.material],
        ["Ingredients", product.ingredient],
        ["Quantity", product.quantity],
      ]
        .filter(([label, value]) => value && value.trim() !== "") // 👈 filter out empty ones
        .map(([label, value], i) => (
          <tr key={i}>
            <td
              style={{
                padding: "10px 0",
                color: "#555",
                width: "150px",
                fontSize: "0.95rem",
              }}
            >
              {label}
            </td>
            <td style={{ fontWeight: "600", fontSize: "0.95rem" }}>
              {value}
            </td>
          </tr>
        ))}
    </tbody>
  </table>
</div>

            {/* BUTTONS */}
            <div style={{ marginTop: "30px", display: "flex", gap: "15px" }}>
              <button
                onClick={handleOrderClick}
                style={{
                  backgroundColor: "#1c22c5ff",
                  color: "white",
                  padding: "14px 25px",
                  borderRadius: "10px",
                  border: "none",
                  fontWeight: "600",
                  fontSize: "1rem",
                  transition: "0.3s",
                  cursor: "pointer",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#56565cff")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "#1a3e67ff")
                }
              >
                Buy Now
              </button>

         
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;
