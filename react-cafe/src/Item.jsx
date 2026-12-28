import { useState } from 'react'
import { items } from './data/items'
import { itemOptions } from './data/itemOptions'
import AddToCart from "./AddToCart";
import DeleteFromCart from "./DeleteFromCart";
import './Order.css'
function Item(props){
    const images = import.meta.glob('./assets/*', {
    eager: true,
    import: 'default'
    });
    //stores customer selections for the extra items for each item
    const [selections, setSelections] = useState({});
    //call the item's options from the list based on category
    const options = itemOptions[props.category];
     // Updates the selected option
    function handleOptionChange(optionName, choice) {
        setSelections(prev => ({
            ...prev,
            [optionName]: choice
        }));
    }
    return (
         <div className="item">
        {/*image of item*/}
        <img src={images[`./assets/${props.image}`]} alt={props.item}/>
        {/*item name*/}
        {/*<span>{props.item}</span>*/}
        <h3>{props.item}</h3>
        <span>{props.description}</span>
        {/*item price*/}
        <span>Price: {props.price}</span>
        {/*buttons for extra options size, extra toppins, less ice*/}
         {/* Customization options */}
            <div className="item-options">

                {Object.entries(options || {}).map(([optionName, choices]) => (

                    <div key={optionName} className="option-group">

                        <h3>{optionName}</h3>
                        <div className="option-buttons">
                        {choices.map((choice) => (

                            <button
                                type="button"
                                key={choice}
                                onClick={() => handleOptionChange(optionName, choice)}
                                className={
                                    selections[optionName] === choice
                                        ? "selected"
                                        : ""
                                }
                            >
                                {choice}
                            </button>

                        ))}
                        </div>

                    </div>

                ))}

            </div>
        {/*button to add to cart*/}
        <AddToCart item={props} userSelections = {selections}/>
        {/*<DeleteFromCart item={props} userSelections = {selections}/>*/}

        </div>
    )
   
}
export default Item