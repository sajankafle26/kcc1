import React, { useEffect, useState } from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import Logo from "../assets/logo.jpg";
import { Link, Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import Category from '../pages/Category';
 

function Header() {
    let [category, setCategory]=useState([])
    useEffect(()=>{
    fetch(`https://bankingkhabar.com/wp-json/wp/v2/categories`).then(item=>item.json()).then(b=>setCategory(b))
    },[])
    
  return (
    <>
    <section className='top text-white py-2'>
        <div className="container">
            <div className="row">
                <div className="col-lg-6">वि सं २०८२ कार्तिक २१ </div>
                <div className="col-lg-6">
                    <ul className='d-flex justify-content-end gap-3'>
                        <li><FaFacebook /></li>
                        <li><FaTwitterSquare /></li>
                        <li>English</li>
                        <li><CiSearch /></li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
    <header className='py-2'>
        <div className="container">
            <div className="row align-items-center">
                    <div className="col-lg-3">
                        <img className='w-100' src={Logo} alt="" />
                    </div>
                     <div className="col-lg-8 offset-lg-1">
                        <img className='w-100' src="https://bankingkhabar.com/wp-content/uploads/2025/09/1200-120-1.gif" alt="" />
                    </div>
            </div>
        </div>
    </header>


    <nav className="navbar navbar-expand-lg navbar-dark py-2">
  <div className="container top">
     
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0 justify-content-between gap-3">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        {category.map((a)=>(
             <li className="nav-item" key={a.id}>
          <Link className="nav-link" to={`/category/${a.id}`}>{a.name}</Link>
        </li>
        ))}
       
        
      </ul>
       
    </div>
  </div>
</nav>

<Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/category/:cid' element={<Category/>}/>
</Routes>
    </>
  )
}

export default Header