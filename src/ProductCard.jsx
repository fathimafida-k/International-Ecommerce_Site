import React from 'react';
import Card from 'react-bootstrap/Card';
import { Link, ServerRouter } from 'react-router-dom';
import SERVER_URL from './SERVER_URL';
 

function ProductCard({data}) {
  return (
    <Card
      style={{
        width: "20rem",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        background: "#ffffff",
        border: "1px solid #e6f0ff",
        transition: "transform 0.3s, box-shadow 0.3s",
        cursor: "pointer",
        textAlign: "center",
      }}
      className="product-card"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px) scale(1.03)";
        e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
      }}
    >
     <Link to={`/product/${data?._id}`}>
        <div style={{ position: "relative" }}>
          <Card.Img
            variant="top"
             src={`${SERVER_URL}/uploads/${data.image}`}
            style={{
            width: "100%",
     height: "300px",
     objectFit: "cover",
            }}
          />
        </div>

    {data?.badge !== "none" && (
  <span
    style={{
      position: "absolute",
      top: "10px",
      left: "10px",
      padding: "5px 12px",
      background: data?.badge === "New Arrival" 
                  ? "#14418eff"  
                  : data?.badge === "Best Seller" 
                  ? "#9e3131ff"  
                  : data?.badge === "Featured" 
                  ? "#FF9800"  
                  : data?.badge === "Trending" && "#1e1e1dff"  ,
      color: "white",
      borderRadius: "8px",
      fontSize: "0.75rem",
      fontWeight: "600",
      textTransform: "capitalize"
    }}
  >
    {data?.badge}
  </span>
)}
      </Link>

      <Card.Body style={{ padding: "1.5rem" }}>
        <h3
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 600,
            fontSize: "18px",
            marginBottom: "8px",
            color: "#111827",
          }}
        >
        {data?.Pname}
        </h3>

        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
              height: "3.3rem",
            fontSize: "0.95rem",
            color: "#4A4A4A",
            marginBottom: "15px",
            lineHeight: "1.4",
           whiteSpace: "nowrap",       
          overflow: "hidden",
             textOverflow: "ellipsis"
          }}
        >
          {data?.description}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontWeight: 700,
              color: "#0A84FF",
              fontSize: "16px",
            }}
          >
              ${data?.price}
          </span>
          </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
