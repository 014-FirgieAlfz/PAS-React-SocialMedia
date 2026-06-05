import './Navbar.css'
import home from './assets/home.png';
import reel from './assets/reel.png';
import chat from './assets/chat.png';
import mag from './assets/Mag.png';
import plus from './assets/plus.png';

import { useState, useContext, useRef, useEffect } from "react";
import { ThemeContext } from "./ThemeContext";

function Navbar({ search, setSearch }) {
const theme = useContext(ThemeContext);
const [showSearch, setShowSearch] = useState(false);
const searchRef = useRef(null);

    useEffect(() => {
        if (showSearch) {
         searchRef.current.focus();
     }
    }, [showSearch]);
    
    return (
        <nav className={theme}>

            <div id='navdiv'>
                <div className="search"> 
                    <img
                        className='btnsrc'
                        src={mag}
                        alt="Search"
                        onClick={() => setShowSearch(true)}
                    />

                    {showSearch && (
                        <input
                        ref={searchRef}
                        type="text"
                        placeholder="Search ?"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}

                        onBlur={() => setShowSearch(false)}
                        />
                    )}
                </div>
                <div className='iconhias'>
                    <img src={home} alt=" " />
                    <img src={reel} alt=" " />
                    <img src={chat} alt=" " />
                    <img src={plus} alt="" />
                </div>
            </div>
        </nav>
    )
}

export default Navbar;