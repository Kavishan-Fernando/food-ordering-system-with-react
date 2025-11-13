import React, { useContext, useState } from 'react'
import './Navbar.css'
import {assets} from '../../assets/assets'
import {Link} from 'react-router-dom'
import { StoreContext } from '../context/StoreContext';

function Navbar({setShowLogin}) {


  const [page,setPage] = useState('home');
const {getTotalCartAmount} = useContext(StoreContext);

  return (
    <div className='navbar'>
     <Link to='/'> <img src={assets.logo} alt='' className='log'/></Link>
      <ul className='navbar-menu'>
        <Link to="/" onClick={()=>{setPage('home')}} className={page ==='home'?'active' : ""}>home</Link>
        <a href='#explore-menu' onClick={()=>{setPage('menu')}} className={page ==='menu'?'active' : ""}>menu</a>
        <a href='#app-download' onClick={()=>{setPage('mobile-app')}} className={page ==='mobile-app'?'active' : ""}>mobie-app</a>
        <a href='#footer' onClick={()=>{setPage('contact us')}} className={page ==='contact us'?'active' : ""}>contact us</a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
          <div className={getTotalCartAmount()===0?"":'dot'}>
            
          </div>
         
        </div>
         <button onClick={()=>setShowLogin(true)}>sign in</button>
      </div>
      
    </div>
  )
}

export default Navbar;

