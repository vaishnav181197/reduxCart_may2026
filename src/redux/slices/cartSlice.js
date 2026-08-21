import { createSlice } from "@reduxjs/toolkit";
import swal from 'sweetalert2'


const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cart: []
    },
    reducers: {
        addtoCart: (state, action) => {
            if (state.cart.find(item => item.id == action.payload.id)) {
                const product = state.cart.find(item => item.id == action.payload.id)
                product.quantity += 1
                // alert("Item Quantity Updated!!")
                swal.fire({
                    title:'Success',
                    text:'Item Quantity Updated',
                    icon:'info'
                })
            }
            else {
                state.cart.push({ ...action.payload, quantity: 1 })
                swal.fire({
                    title:"Success",
                    text:"Item Added to Cart",
                    icon:'success'
                })
            }

        },
        removeFromCart: (state, action) => {
            state.cart = state.cart.filter(item => item.id != action.payload)
            // alert("Item Removed From Cart!!")
            swal.fire({
                title:"Removed!",
                text:"Item Removed From Cart!!",
                icon:"error"
            })
        },
        increaseQuantity: (state, action) => {
            const product = state.cart.find(item => item.id == action.payload)
            product.quantity += 1
        },
        decreaseQuantity: (state, action) => {
            const product = state.cart.find(item => item.id == action.payload)
            if (product.quantity == 1) {
                state.cart = state.cart.filter(item => item.id != action.payload)
            }
            else {
                product.quantity -= 1
            }
        },
        checkout:(state,action)=>{
            state.cart=[]
        }
    }
})



export default cartSlice.reducer
export const { addtoCart, removeFromCart, increaseQuantity, decreaseQuantity,checkout } = cartSlice.actions