import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
  <>
  <div className='bg-dark container-fluid p-3 text-light'>
    <div className="row">
      <div className="col-sm-12 col-lg-4">
        <h3>REDUXCART</h3>
        <p style={{textAlign:'justify'}}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Omnis earum quis, rem aspernatur necessitatibus esse quod natus reiciendis cumque mollitia corporis placeat reprehenderit eveniet perferendis voluptate optio atque rerum consequuntur?
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus aspernatur velit autem voluptatem similique consequatur odio qui distinctio, ad ipsum eos nulla corporis deleniti harum, et molestias minima. Iure, tempora.
        </p>
      </div>
      <div className="col-sm-12 col-lg-4 d-flex flex-column align-items-center">
        <h3>Links</h3>
        <p><Link to={'/'}>Home</Link></p>
        <p><Link to={'/cart'}>Cart</Link></p>
        <p><Link to={'/wish'}>Wishlist</Link></p>
      </div>
      <div className="col-sm-12 col-lg-4">
        <h3>Contact US</h3>
        <ul>
          <li>Address : <b>Calicut,Kerala</b></li>
          <li>Phone : <b>9876543210</b></li>
          <li>Email : <b>reduxcart@gmail.com</b></li>
        </ul>
      </div>
    </div>
    <h6 className="text-center">ReduxCart &copy; 2026 . Allrights Reserved</h6>
  </div>
  </>
  )
}

export default Footer