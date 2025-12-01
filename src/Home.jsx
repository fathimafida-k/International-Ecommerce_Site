import React, { useEffect, useState } from 'react'
import Header from './Header'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'
import Footer from './Footer'
import { getProductAPI } from './AllApi'

function Home() {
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
const newArrival = Product.filter(item=>item.badge=="New Arrival")
const trending = Product.filter(item=>item.badge=="Trending")
const feutured = Product.filter(item=>item.badge=="Featured")
    
  return (
    <div>
        <Header/>
   <div style={{ position: "relative", width: "100%", minHeight: "650px" }}>
  {/* Background Image */}
  <div
  className='img-fluid'
    style={{
        
      background:
        "url('https://static.vecteezy.com/system/resources/thumbnails/037/120/169/small/ai-generated-generative-ai-empty-shopping-cart-on-blue-background-minimalistic-shop-online-free-delivery-discounts-and-sale-concept-free-photo.jpg')",
      backgroundSize: "cover",
      width: "100%",
      height: "100%",
      position: "absolute",
      top: 0,
      left: 0,
    }}
  >
    
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.35)",
      }}
    ></div>
  </div>

  {/* Hero Content */}
  <div
    style={{
      position: "absolute",
      zIndex: 3,
      top: "50%",
      left: "8%", 
      transform: "translateY(-50%)", 
      textAlign: "left",
      maxWidth: "600px", 
      color: "#FFFFFF",
      padding: "0 10px",
    }}
  >
    <h1
      style={{
        fontWeight: 700,
        fontFamily: "Inter, sans-serif",
        fontSize: "clamp(28px, 5vw, 56px)",
        marginBottom: "20px",
      }}
    >
      Shop Worldwide. Delivered to Your Door
    </h1>

    <p
      style={{
        fontSize: "clamp(16px, 1.5vw, 20px)",
        fontFamily: "Inter, sans-serif",
        marginBottom: "30px",
        lineHeight: 1.5,
        color: "#F3F4F6",
      }}
    >
      Discover top brands and unique products from the US, Europe, Korea, Japan, and more — all in one place.
    </p>

    <Link
      to={"/all"}
      className="btn fw-bold"
      style={{
        backgroundColor: "#0A84FF",
        color: "#FFFFFF",
        fontFamily: "Poppins, sans-serif",
        fontSize: "16px",
        padding: "14px 32px",
        borderRadius: "8px",
        textDecoration: "none",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#006FE0")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0A84FF")}
    >
      Shop Now
    </Link>
  </div>
</div>

 <div className='mt-5'>
    <h2 className='text-center' style={{color:"#111827",fontFamily:"inter",fontSize:"clamp(24px, 3vw, 36px);"}}>New  <span style={{color:'#0A84FF'}}>Arrivals</span></h2>
        <div style={{ paddingTop: "6rem" }} className='row mt-5'>
        {Product.length ?
          newArrival.map(item => (
           <div className='col-12 col-md-6 col-lg-3 mt-2 mb-2 ms-4'>

              <ProductCard data={item} />
            </div>
          ))
          :
          <div className='text-center' style={{ color: "#456", fontFamily: "Inter", borderRadius: "8px", padding: "10px 20px" }}>
            <h2>No Products to display</h2>
          </div>
        }
      </div>
 </div>

  <div className='mt-5'>
    <h2 className='text-center' style={{color:"#111827",fontFamily:"inter",fontSize:"clamp(24px, 3vw, 36px);"}}>Featured Products</h2>
        <div style={{ paddingTop: "6rem" }} className='row mt-5'>
        {Product.length ?
          feutured.map(item => (
           <div className='col-12 col-md-6 col-lg-3 mt-2 mb-2 ms-4'>

              <ProductCard data={item} />
            </div>
          ))
          :
          <div className='text-center' style={{ color: "#456", fontFamily: "Inter", borderRadius: "8px", padding: "10px 20px" }}>
            <h2>No Products to display</h2>
          </div>
        }
      </div>
 </div>


   <div className='mt-5'>
    <h2 className='text-center' style={{color:"#111827",fontFamily:"inter",fontSize:"clamp(24px, 3vw, 36px);"}}>Trending</h2>
        <div style={{ paddingTop: "6rem" }} className='row mt-5'>
        {Product.length ?
          trending?.map(item => (
           <div className='col-12 col-md-6 col-lg-3 mt-2 mb-2 ms-4'>

              <ProductCard data={item} />
            </div>
          ))
          :
          <div className='text-center' style={{ color: "#456", fontFamily: "Inter", borderRadius: "8px", padding: "10px 20px" }}>
            <h2>No Products to display</h2>
          </div>
        }
      </div>
 </div>
 <div className='mt-5'>
        <h2 className='text-center' style={{color:"#111827",fontFamily:"inter",fontSize:"clamp(24px, 3vw, 36px);"}}>Shop By <span style={{color:'#0A84FF'}}>Category</span></h2>
        {/* cat */}
       <div className='row justify-content-around mt-5'>
        {/* cat1 */}
  <Link     to={"/all?category=Electronics Gadgets"} className="col-lg-3 col-md-4 col-sm-6 mb-4" style={{ textDecoration: 'none' }}>
  <div
    style={{
      width: "180px",
      height: "180px",
      borderRadius: "50%",
      overflow: "hidden",
      boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.08)";
      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
    }}
  >
    <img
      src="https://img.freepik.com/premium-photo/flat-lay-various-electronic-devices-white-background_14117-592771.jpg?w=360"
      alt="Electronics Gadgets"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>

  <h3
    style={{
      fontFamily: "Poppins, sans-serif",
      fontWeight: 600,
      color: "#111827",
      fontSize: "1.2rem",
      textAlign: "center",
      marginTop: "12px",
    }}
  >
    Electronics Gadgets
  </h3>
</Link>


        {/*  */}
        {/* cat2 */}
            <Link to={"/all?category=Fashion"} className="col-lg-3 col-md-4 col-sm-6 mb-4" style={{ textDecoration: 'none' }}>
  <div
    style={{
      width: "180px",
      height: "180px",
      borderRadius: "50%",
      overflow: "hidden",
      boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.08)";
      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
    }}
  >
    <img
      src="https://i.pinimg.com/originals/ca/5e/b9/ca5eb98d447736e1a11b0150af8926e5.jpg"
      alt="Fashion"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>

  <h3
    style={{
      fontFamily: "Poppins, sans-serif",
      fontWeight: 600,
      color: "#111827",
      fontSize: "1.2rem",
      textAlign: "center",
      marginTop: "12px",
    }}
  >
  Fashion
  </h3>
</Link>


        {/*  */}
        {/* cat3 */}
            <Link  to={"/all?category=Beauty_PersonalCare"} className="col-lg-3 col-md-4 col-sm-6 mb-4" style={{ textDecoration: 'none' }}>
  <div
    style={{
      width: "180px",
      height: "180px",
      borderRadius: "50%",
      overflow: "hidden",
      boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.08)";
      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
    }}
  >
    <img
      src="https://5.imimg.com/data5/SELLER/Default/2022/6/WG/SF/VD/89066999/cosmetic-products-photography.jpg"
      alt=" Beauty & Personal Care"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>

  <h3
    style={{
      fontFamily: "Poppins, sans-serif",
      fontWeight: 600,
      color: "#111827",
      fontSize: "1.2rem",
      textAlign: "center",
      marginTop: "12px",
    }}
  >
  Beauty & Personal Care
  </h3>
</Link>

        {/*  */}
        {/* cat4 */}
          <Link to={"/all?category=Home_Kitchen"} className="col-lg-3 col-md-4 col-sm-6 mb-4" style={{ textDecoration: 'none' }}>
  <div
    style={{
      width: "180px",
      height: "180px",
      borderRadius: "50%",
      overflow: "hidden",
      boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.08)";
      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
    }}
  >
    <img
      src="https://www.tasteofhome.com/wp-content/uploads/2018/07/Facebook-Cost-Plus-World-Market.jpg"
      alt="Home & Kitchen"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>

  <h3
    style={{
      fontFamily: "Poppins, sans-serif",
      fontWeight: 600,
      color: "#111827",
      fontSize: "1.2rem",
      textAlign: "center",
      marginTop: "12px",
    }}
  >
 Home & Kitchen
  </h3>
</Link>
        {/*  */}
        {/* cat5 */}
           <Link to={"/all?category=Fitness_Health"} className="col-lg-3 col-md-4 col-sm-6 mb-4" style={{ textDecoration: 'none' }}>
  <div
    style={{
      width: "180px",
      height: "180px",
      borderRadius: "50%",
      overflow: "hidden",
      boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.08)";
      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
    }}
  >
    <img
      src="https://media.istockphoto.com/id/947527170/photo/creative-flat-lay-of-sport-and-fitness-equipments.jpg?s=612x612&w=0&k=20&c=7yebhwRTMciSfJXn1p9bZVCjT3qbMJzT-F7xRya-VN4="
      alt="Fitness & Health"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>

  <h3
    style={{
      fontFamily: "Poppins, sans-serif",
      fontWeight: 600,
      color: "#111827",
      fontSize: "1.2rem",
      textAlign: "center",
      marginTop: "12px",
    }}
  >
Fitness & Health
  </h3>
</Link>
        {/*  */}
        {/* cat-6 */}
           <Link  to={"/all?category=Toys_Kids"} className="col-lg-3 col-md-4 col-sm-6 mb-4" style={{ textDecoration: 'none' }}>
  <div
    style={{
      width: "180px",
      height: "180px",
      borderRadius: "50%",
      overflow: "hidden",
      boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.08)";
      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
    }}
  >
    <img
      src="https://thumbs.dreamstime.com/b/kids-girls-engaging-daycare-two-toddler-children-playing-educational-toys-kindergarten-109927653.jpg"
      alt="Toys & Kids"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>

  <h3
    style={{
      fontFamily: "Poppins, sans-serif",
      fontWeight: 600,
      color: "#111827",
      fontSize: "1.2rem",
      textAlign: "center",
      marginTop: "12px",
    }}
  >
 Toys & Kids
  </h3>
</Link>
        {/*  */}
        {/* cat7 */}
           <Link  to={"/all?category=Travel_Accessories"} className="col-lg-3 col-md-4 col-sm-6 mb-4" style={{ textDecoration: 'none' }}>
  <div
    style={{
      width: "180px",
      height: "180px",
      borderRadius: "50%",
      overflow: "hidden",
      boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.08)";
      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
    }}
  >
    <img
      src="https://img.freepik.com/premium-photo/flat-lay-composition-with-suitcase-travel-accessories-yellow-background-summer-vacation_495423-45215.jpg"
      alt="Travel"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>

  <h3
    style={{
      fontFamily: "Poppins, sans-serif",
      fontWeight: 600,
      color: "#111827",
      fontSize: "1.2rem",
      textAlign: "center",
      marginTop: "12px",
    }}
  >
Travel & Accessories
  </h3>
</Link>
        {/*  */}
        {/* cat-8 */}
            <Link  to={"/all?category=Lifestyle_Hobbies"} className="col-lg-3 col-md-4 col-sm-6 mb-4" style={{ textDecoration: 'none' }}>
  <div
    style={{
      width: "180px",
      height: "180px",
      borderRadius: "50%",
      overflow: "hidden",
      boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
      cursor: "pointer",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.08)";
      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
    }}
  >
    <img
      src="https://img.freepik.com/premium-photo/flat-lay-various-stationery-items-arranged-blue-background_14117-676006.jpg"
      alt="Lifestyle & Hobbies"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>

  <h3
    style={{
      fontFamily: "Poppins, sans-serif",
      fontWeight: 600,
      color: "#111827",
      fontSize: "1.2rem",
      textAlign: "center",
      marginTop: "12px",
    }}
  >
 Lifestyle & Hobbies
  </h3>
</Link>
        {/*  */}
       </div>
 </div>

<Footer/>

    </div>
  )
}

export default Home