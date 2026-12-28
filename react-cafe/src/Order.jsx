import { useState, createContext } from 'react'
//import './order.css'
import { items } from './data/items'
import Item from "./Item";
import Nav from "./Nav";
//import AddToCart from "./AddToCart";
import Footer from "./Footer";
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router';
import CartDisplay from './CartDisplay';

export const cartContext = createContext();

function Order() {
  const [count, setCount] = useState(0)
  const [filter, setFilter] = useState("all")
  const [visible, setVisible] = useState(false)

  const [cartItems, setCartItems] = useState({});

  const filteredItems= items.filter(item=>{
    if (filter === "all"){
      return true;
    }
    return item.category === filter;
  })

  return (
    <cartContext.Provider value = {{cartItems, setCartItems}}>
      {/*didn't put cartItems = {cartItems}*/}
    <>
    
    <Nav title="Menu" visible={visible} setVisible={setVisible} hidden={false}/>
    {/*<h2>It works!</h2>*/}
    <div id="filter-buttons">
      <button onClick={()=>setFilter("all")}>All</button>
      <button onClick={()=>setFilter("beverage")}>Beverage</button>
      <button onClick={()=>setFilter("breakfast")}>Breakfast</button>
      <button onClick={()=>setFilter("lunch")}>Lunch</button>
      <button onClick={()=>setFilter("dessert")}>Dessert</button>
    </div>
    <CartDisplay visible={visible}/>
      <section id="order-items">
        {filteredItems.map((item)=>(
          <Item 
            key = {item.item}
            item = {item.item}
            image = {item.image}
            description={item.description}
            price={item.price}
            category={item.category}
          />
        ))}
      </section>
      <Footer />
    </>
    </cartContext.Provider>
  )
}

export default Order