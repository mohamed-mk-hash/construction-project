import React, { useEffect, useState } from 'react'
import Hero from '../Common/Hero'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import { Link, useParams } from 'react-router-dom'
import { apiUrl, FileUrl } from '../Common/http';


const BlogDetails = () => {

     const params = useParams();
  const [article, setArticle] = useState([]);
  const [articles, setArticles] = useState([]);

   const fetchArticles = async () => {
    const res = await fetch (`${apiUrl}get-latest-articles`, {
      method: 'GET'
    });

    const result = await res.json();
    setArticles(result.data);

  }


  const fetchArticle = async () => {
    const res = await fetch (`${apiUrl}get-article/${params.id}`, {
      method: 'GET'
    });

    const result = await res.json();
    setArticle(result.data);
    console.log(result.data);

  }

    useEffect(() => {
        fetchArticle()
        fetchArticles()
      },[params.id]);

      const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
};

  return (
    <>
    <Header/>
    <main>
         <Hero
         preheading='Quality. Integrity. Value.  '
          Heading= 'Blog & News'
           />
            <section className="section-11">
                <div className="container py-5">
            <div className="row">
                <div className="col-md-8">
                    <h2>{article.title}</h2>
                    <div className="pb-3">by <strong>{article.author}</strong> on {formatDate(article.created_at)} </div>

                    <div className="pe-md-5 pb-3">
                  <img src={`${FileUrl}uploads/articles/large/${article.image}`} alt="" className="w-100 py-3"/>                     
                    </div>
                    <div dangerouslySetInnerHTML={{__html:article.content }}>

                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow border-0 sidebar">
                        <div className="card-body px-5 py-4">
                            <h3 className="mt-2 mb-3">Latest Blogs</h3>
                            {
                                articles && articles.map(article => {
                                    return (
                                <div className="d-flex border-bottom mb-3 pb-2">
                                  <div className="pe-3 pb-2">
                                  <Link to={`/blog/${article.id}`}><img width={100} src={`${FileUrl}uploads/articles/small/${article.image}`} alt=""/></Link>
                                </div>
                                <Link to={`/blog/${article.id}`} className='title'>{article.title}</Link>
                                <br/>
                                </div>
                                    )
                                })
                            }
                           
                        </div>
                    </div>
                </div>
            </div>
           </div>
            </section>
           
    </main>
    <Footer/>
    </>
  )
}

export default BlogDetails
