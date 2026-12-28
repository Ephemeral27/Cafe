import {useContext} from 'react'
import {cartContext} from './Order'

function AddToCart(props){
    //gets the product (item) and the list of options (userSelections)
    const {cartItems, setCartItems} = useContext(cartContext)
    //var numItems = 0;
    

    return(
        <button onClick={
            ()=>setCartItems(prev=>({...prev, [props.item.item]: 
                {item: props.item,
                    selections: props.userSelections
                }
            }))}>Add to Cart!
        </button>
    )
}
export default AddToCart