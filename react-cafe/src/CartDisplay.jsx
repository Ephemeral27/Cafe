import './CartDisplay.css'
import {useContext} from 'react'
import {cartContext} from './Order'
import DeleteFromCart from "./DeleteFromCart";
function CartDisplay(props){
    const {cartItems, setCartItems} = useContext(cartContext)
    return(
        <div id="cart-popup" className={props.visible ? "visible": ""}>
            <h2>My Order</h2>
            {Object.values(cartItems).map((value)=>(
                <div className="ordered-item">
                    <h3>{value.item.item}</h3>
                    <p>{value.item.price}</p>
                
                <div className="item-selections">
                    {/*<p className="selection-title">Add Ons:</p>*/}
                    {Object.entries(value.selections).map(([option,choice])=>(
                        <p>{option}: {choice}</p>
                    ))}
                </div>
                <DeleteFromCart value={value} />
                </div>
            ))}
            
        </div>
    )
}
export default CartDisplay