import React, { useEffect, useState } from 'react'

function Home() {
     let [recent, setRecent]=useState([])
     let [postByCat, setPostByCat]=useState([])
        useEffect(()=>{
        fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts`).then(item=>item.json()).then(b=>setRecent(b))
         fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=89`).then(item=>item.json()).then(b=>setPostByCat(b))
        },[])
  return (
    <>
    <section className='pt-5'>
        <div className="container">
            <div className="col-lg-5 mx-auto">
            <img className='w-100' src="https://bankingkhabar.com/wp-content/uploads/2025/09/800-x-200-2.gif" alt="" />
            </div>
        </div>
    </section>
    <section className='py-4'>
        {recent.slice(0,4).map((a)=>(
             <article className='container text-center py-4' key={a.id}>
                <h1 className='fw-bold py-2'>{a.title.rendered}</h1>
                <img className='w-100' src={a.featured_image_src} alt="" />
        </article>
        ))}
       
    </section>
    <section className='pt-5'>
        <div className="container">
            <div className="col-lg-5 mx-auto">
            <img className='w-100' src="https://bankingkhabar.com/wp-content/uploads/2025/10/800X200.gif" alt="" />
            </div>
        </div>
    </section>

    <section className='artha py-3'>
        <div className="container">
            <div className="row">
                {postByCat.slice(0,3).map((a)=>(

                
                <div className="col-lg-4">
                    <img className='w-100' src={a.featured_image_src} alt="" />
                    <h5 className='py-2'>{a.title.rendered}</h5>
                </div>
                ))}
            </div>
        </div>
    </section>
    </>
  )
}

export default Home