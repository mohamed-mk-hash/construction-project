import React from 'react'

const Footer = () => {
  return (
      <footer>
      <div className="container py-5">
        <div className="row">
          <div className="col-md-3 ">
            <h3 className='mb-3 footer-title'>UrbanEdge Constructions</h3>
              <div className="pe-5">
              <p>Our post-construction services gives you peace of mind knowing that we are still here for you even after.</p>
              </div>
          </div>

          <div className="col-md-3 offset-md-1">
               <h3 className='mb-3 footer-title'>Our Services</h3>
               <ul>
                <li><a href="">Speciality Construction</a></li>
                <li><a href="">Speciality Construction</a></li>
                <li><a href="">Speciality Construction</a></li>
                <li><a href="">Speciality Construction</a></li>
               </ul>
          </div>

          <div className="col-md-3 ">
             <h3 className='mb-3 footer-title'>Quick Links</h3>
               <ul>
                <li><a href="">About us</a></li>
                <li><a href="">Services</a></li>
                <li><a href="">Projects</a></li>
                <li><a href="">Blogs</a></li>
               </ul>
          </div>

          <div className="col-md-2 move-left">
            <h3 className='mb-3 footer-title'>Contact Us</h3>
               <ul>
                <li><a href="">0551239279</a></li>
                <li><a href="">aminemokhtari028@gmail.com</a></li>
                  <li>Alger, Algeria</li>
               </ul>
          </div>
          <hr/>
          <div className="text-center pt-4">
            Copyright © 2025 UrbanEdge Construtions. All Rights Reserved.
          </div>
        </div>
      </div>
      </footer>
  )
}

export default Footer
