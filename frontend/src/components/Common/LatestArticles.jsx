import React, { useEffect, useState } from 'react'
import { apiUrl, FileUrl } from './http';
import { Link } from 'react-router-dom';


const LatestArticles = () => {

      const [article, setArticle] = useState([]);
          const fetchLatestArticles = async () => {
        
               const res = await fetch(apiUrl + 'get-latest-articles?limit=4', {
                  'method' : 'GET',
                });
                const result = await res.json();
                setArticle(result.data)
          }
        
          useEffect(() => {
            fetchLatestArticles()
          },[]);

  return (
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
                   <div className="col-md-4 px-3">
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
  )
}

export default LatestArticles
