import React,{useState,useEffect} from 'react'
import { FaStar } from "react-icons/fa";
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';


function ProductView() {
  const [detail,setDetail]=useState({})

  const {id}=useParams()

  useEffect(()=>{
      getProduct()
  },[])

  const {products}=useSelector(state=>state.productReducer)

  
  // console.log(id)
  console.log(detail)

  const getProduct=()=>{
    const productArray=JSON.parse(sessionStorage.getItem('products'))
    console.log(productArray)
    setDetail(productArray.find(item=>item.id==id))
  }


  return (
    <>
    <div className='container-fluid'>
      <h2>Product Details</h2>
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-6">
            <img src={detail?.thumbnail}
             alt="prdimg" width={'100%'} />
          </div>
          <div className="col-sm-12 col-md-6 d-flex flex-column justify-content-center">
            <h2>{detail?.title}</h2>
            <h6 className="text-end">CATEGORY : <b>{detail?.category}</b></h6>
            <h6>PRICE : <b>$.{detail?.price}</b></h6>
            <p style={{textAlign:'justify'}}>
              {detail?.description}
            </p>
            <h6>Rating : <span><FaStar className='text-warning'/>{' '}{detail?.rating}</span></h6>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default ProductView