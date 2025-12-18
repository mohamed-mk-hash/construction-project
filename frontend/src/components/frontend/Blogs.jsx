import React, { useEffect, useState } from 'react'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import Hero from '../Common/Hero'
import { apiUrl, FileUrl } from '../Common/http';
import { Link } from 'react-router-dom';


const Blogs = () => {

     const [article, setArticle] = useState([]);
      const fetchAllArticles = async () => {
    
           const res = await fetch(apiUrl + 'get-articles', {
              'method' : 'GET',
            });
            const result = await res.json();
            console.log(result)
            setArticle(result.data)
      }
    
      useEffect(() => {
        fetchAllArticles()
      },[]);
  return (
    <>
    <Header/>

    <Hero
  preheading="Quality. Integrity. Value.  "
  Heading={
    <>
     Blogs

    </>
  }
  text={
    <>
      We excel at transforming visions into reality <br />
      through outstanding craftsmanship and precise.
    </>
  }
/>

         {/* BLOG */}

         <section className="section-7 bg-light py-5">
          <div className="container py-5">
          <div className="section-header text-center">
              <span>Blog & News</span>
              <h2>Articles & blog post</h2>
              <p>
              We offer a diverse array of construction services, spanning residential, commercial, and industrial projects.
              </p>
            </div>
            <div className="row pt-4 mb-2">
              {
                           article && article.map(article => {
                                  return (
              <div className="col-md-4">
                <div className="card shadow border-0">
                  <div className="card-img top">
                   <img src={`${FileUrl}uploads/articles/small/${article.image}`} alt="" className="w-100 h-100"/>
                  </div>
                  <div className="card-body p-4">
                    <div className="mb-3">
                      <Link to={`/blog/${article.id}`} className="title">{article.title}</Link>
                    </div>
                    <div>
                      <Link to={`/blog/${article.id}`} className="btn btn-primary small">Read More</Link>
                    </div>
                  </div>
                </div>
              </div>
               )
                                      })
                                  }
            </div>
          </div>
         </section>
    <Footer/>
    </>
  )
}

export default Blogs