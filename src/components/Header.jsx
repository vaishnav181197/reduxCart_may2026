import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { FaOpencart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { useSelector,useDispatch } from 'react-redux';
import { searchProduct } from '../redux/slices/productSlice';

function Header() {

    const dispatch=useDispatch()

    const {cart}=useSelector(state=>state.cartReducer)
    const {wishlist}=useSelector(state=>state.wishlistReducer)

    return (
        <Navbar className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/">
                    <FaOpencart className='text-danger' style={{fontSize:'25px'}}/>
                    {' '}
                    REDUXCART
                </Navbar.Brand>
                <input type="search" onChange={(e)=>{dispatch(searchProduct(e.target.value))}} placeholder='Enter Keyword to search' className="form-control w-50 border border-dark" />
                <div className='d-flex gap-3'>
                    <Link to={'/cart'} className="btn btn-outline-dark"><FaShoppingCart className='text-success'/>{' '}Cart{' '}<span className='bg-dark badge'>{cart?.length}</span> </Link>
                    <Link to={'/wish'} className="btn btn-outline-dark"><FaHeart className='text-danger'/>{' '}WishList{' '}<span className='badge bg-dark'>{wishlist?.length}</span></Link>
                </div>
            </Container>
        </Navbar>
    )
}

export default Header