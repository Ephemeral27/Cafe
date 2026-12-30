import { Link } from 'react-router';
import Nav from "./Nav";
import Footer from "./Footer";
import CafeMain from "./assets/Window.png"
import Order from "./assets/Order2.png"
import './Home.css';
function Home(){
return(
    <div id="home">
        <Nav title="Welcome!" hidden={true}/>
        {/*<div id="image-container">*/}
        <Link to="/order" id="image-container">
        <img className="window" src={CafeMain} />
        <div id="box"><img src={Order} /></div>
        {/*<div id="layer1"></div>
        <div id="layer2"></div>
        <div id="layer3"></div>
        <div id="layer4"></div>
        {/*</div>*/}
        </Link>
        <div className="stack-card">
            <h3>About Totoro's Kitchen</h3>
            <h6>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</h6>
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            
            </div>
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
        <Footer />
    </div>
)
}
export default Home