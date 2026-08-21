import React from 'react'
import { FaCartPlus } from "react-icons/fa";
import { FaHeartCircleXmark } from "react-icons/fa6";
import { useSelector,useDispatch } from 'react-redux';
import { addtoCart } from '../redux/slices/cartSlice';
import { removeFromWishlist } from '../redux/slices/wishSlice';

function Wishlist() {

  const { wishlist } = useSelector(state => state.wishlistReducer)
  // console.log(wishlist)
  const dispatch=useDispatch()

  const handleAddtocart=(product)=>{
    dispatch(addtoCart(product))
    dispatch(removeFromWishlist(product.id))
  }

  return (
    <>
      <h1>Wishlist</h1>
      <section className="py-5">
        <div className="container px-4 px-lg-5 mt-5">

          {
            wishlist?.length > 0 ?
              <div className="row gx-4 gx-lg-5 row-cols-2 row-cols-md-3 row-cols-xl-4 justify-content-center">

                {
                  wishlist?.map(item => (
                    <div className="col mb-5">
                      <div className="card h-100">
                        <img className="card-img-top" src={item?.thumbnail} alt="product" />
                        <div className="card-body p-4">
                          <div className="text-center">
                            <h5 className="fw-bolder">{item?.title}</h5>
                            ${item?.price}
                          </div>
                        </div>
                        <div className="card-footer p-4 pt-0 border-top-0 bg-transparent d-flex justify-content-between">
                          <button className="btn" onClick={()=>{handleAddtocart(item)}}>
                            <FaCartPlus className='text-success' />
                          </button>
                          <button className="btn" onClick={()=>{dispatch(removeFromWishlist(item?.id))}}>
                            <FaHeartCircleXmark className='text-danger' />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                }





              </div>
              :
              <h3 className="text-center text-danger">No Items Added!!</h3>

          }



        </div>
      </section>
    </>
  )
}

export default Wishlist