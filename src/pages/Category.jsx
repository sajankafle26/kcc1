import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Category() {
    let {cid}=useParams()
    let [postByCat, setPostByCat]=useState([])
      useEffect(()=>{
             fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${cid}`).then(item=>item.json()).then(b=>setPostByCat(b))
            },[cid])
  return (
     <>
     <section className='artha'>
        <div className="container">
            <h2>Category Post</h2>
            <div className="row">
                 <div className="row">
                {postByCat.map((a)=>(

                
                <div className="col-lg-4">
                    <img className='w-100' src={a.featured_image_src} alt="" />
                    <h5 className='py-2'>{a.title.rendered}</h5>
                </div>
                ))}
            </div>
            </div>
        </div>
     </section>
     </>
  )
}

export default Category