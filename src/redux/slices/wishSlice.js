import { createSlice } from "@reduxjs/toolkit";
import swal from 'sweetalert2'


const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: {
        wishlist: []
    },
    reducers: {
        addtoWishlist: (state, action) => {
            if (state.wishlist.find(item => item.id === action.payload.id)) {
                // alert("Item Already Exist in Wishlist!!")
                swal.fire({
                    title:"Item Exists!",
                    text:"Item already exist in Wishlist",
                    icon:"info"
                })
            }
            else {
                state.wishlist.push(action.payload)
                // alert("Item Added to Wishlist!")
                swal.fire({
                    title:"Success",
                    text:"Item Added to Wishlist!!",
                    icon:"success"
                })
            }
        },
        removeFromWishlist:(state,action)=>{
            state.wishlist=state.wishlist.filter(item=>item.id!=action.payload)
            swal.fire({
                title:"Removed!",
                text:"Item Removed!!",
                icon:"error"
            })
        }
    }
})


export default wishlistSlice.reducer
export const {addtoWishlist,removeFromWishlist}=wishlistSlice.actions