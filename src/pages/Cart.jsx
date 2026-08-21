import React from 'react'
import { FaRegTrashAlt } from "react-icons/fa";
import { useSelector,useDispatch } from 'react-redux';
import { increaseQuantity,decreaseQuantity,removeFromCart,checkout } from '../redux/slices/cartSlice';


function Cart() {

  const { cart } = useSelector(state => state.cartReducer)
  const dispatch=useDispatch()

  return (
    <>
      <div className='container-fluid '>
        <h2>Cart Summery</h2>
        <div className="row">
          <div className="col-sm-12 col-md-9" >
            {
              cart?.length > 0 ?
                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>SL.NO</th>
                      <th>TITLE</th>
                      <th>IMAGE</th>
                      <th>PRICE</th>
                      <th>QTY</th>
                      <th>TOTAL PRICE</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      cart?.map((item,index) => (
                        <tr>
                          <td>{index+1}</td>
                          <td>{item?.title}</td>
                          <td>
                            <img src={item?.thumbnail}
                              alt="product" height={'250px'} width={'250px'} />
                          </td>
                          <td>
                            <span>$.{item?.price}</span>
                          </td>
                          <td className="d-flex flex-wrap gap-2">
                            <button className="btn border" onClick={()=>{dispatch(increaseQuantity(item?.id))}}>+</button>
                            <span className="border p-2 rounded bg-light">{item?.quantity}</span>
                            <button className="btn border" onClick={()=>{dispatch(decreaseQuantity(item?.id))}}>-</button>
                          </td>
                          <td>
                            <span>{item?.price*item?.quantity}</span>
                          </td>
                          <td>
                            <button className="btn" onClick={()=>{dispatch(removeFromCart(item?.id))}}>
                              <FaRegTrashAlt className="text-danger" />
                            </button>
                          </td>
                        </tr>
                      ))
                    }

                  </tbody>
                </table>
                :
                <div>
                  <h3 className="text-center text-danger">No Items Added Yet!!</h3>
                </div>

            }

          </div>
          <div className="col sm-12 col-md-3">
            <div className="m-2 border border-2 shadow p-3">
              <h4>Total Items : <span>{cart?.length}</span></h4>
              <h4>Total Amount : <span>${cart?.reduce((prev,item)=>prev+(item.price*item.quantity),0)}</span></h4>
              <div className="d-grid">
                <button className="btn btn-success" onClick={()=>{dispatch(checkout())}}>CHECKOUT</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Cart