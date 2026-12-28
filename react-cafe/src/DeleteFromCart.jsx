import {useContext} from 'react'
import {cartContext} from './Order'
import './DeleteFromCart.css'
function DeleteFromCart(props){
    const {cartItems, setCartItems} = useContext(cartContext)
    function handleDelete(){
        const itemToDelete = props.value.item.item;
        setCartItems(prev=>{
            const updatedCart = {...prev};
            delete cartItems[itemToDelete];
            return updatedCart;
    })
    }
    return(
    <button onClick={handleDelete}>Delete From Cart</button>
    )
}
export default DeleteFromCart