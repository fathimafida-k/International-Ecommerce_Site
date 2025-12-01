import React, { useContext, useEffect, useState } from 'react'
import Header from './Header'
import ProductCard from './ProductCard'
import { useSearchParams } from 'react-router-dom'
import { getProductAPI } from './AllApi'
import { searchProductContext } from './ContextApi'


function AllProduct() {
  const [Product, setProduct] = useState([])
    const {searchKey} = useContext(searchProductContext)
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const result = await getProductAPI(searchKey);
        console.log("result",result);
        
        let allProducts = result.data;
    console.log(category);
    
       
        if (category) {
          allProducts = allProducts.filter(
            item => item.category === category
          );
        }

        setProduct(allProducts);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProducts();
  }, [category,searchKey]);

  return (
    <div>
      <Header allproduct={true} />

      <div style={{ paddingTop: "6rem" }} className='row d-flex justify-content-around mt-5'>
        {Product?.length ?
          Product?.map(item => (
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
  )
}

export default AllProduct
