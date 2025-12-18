import React, { useEffect, useState } from 'react'
import Header from '../../Common/Header'
import Sidebar from '../../Common/Sidebar'
import Footer from '../../Common/Footer'
import { apiUrl, token } from '../../Common/http'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'

const Show = () => {

     const [article, SetArticle] = useState([]);
        
          const FetchArticles = async () => {
            const res = await fetch(apiUrl + 'articles', {
              'method' : 'GET',
              'headers' : {
                'Content-type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${token()}`
              }
            });
              const result = await res.json();
              SetArticle(result.data);
          }
    
          const deletearticle = async (id) => {
              if(confirm("Are you sure you want to delete?")) {
                const res = await fetch(apiUrl + 'articles/'+id, {
              'method' : 'DELETE',
              'headers' : {
                'Content-type' : 'application/json',
                'Accept' : 'application/json',
                'Authorization' : `Bearer ${token()}`
              }
            });
              const result = await res.json();
    
              if(result.status == true) {
                       toast.success(result.message)
                       const NewProjecets = article.filter(articles => articles.id != id)
                       SetArticle(NewProjecets);
                    } 
              }
          }
    
          useEffect(()=> {
           FetchArticles();
          },[])

  return (
    <>
        <Header/>
    <main>
        <div className="container my-5">
            <div className="row">
            <div className="col-md-3">
              <Sidebar/>
            </div>

            <div className="col-md-9 ">
                <div className="card shadow border-0">
                    <div className="card-body p-4">

                        <div className="d-flex justify-content-between">
                            <div className="h5">articles</div>
                             <Link to='/admin/articles/create' className="btn btn-primary">Create</Link>
                        </div>
                        <hr/>
                        
                         <table className="table table-striped">
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Name</th>
                              <th>Slug</th>
                              <th>Status</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {
                              article && article.map(article => {
                                return (
                                <tr key={`article-${article.id}`}>
                                 <td>{article.id}</td>
                                 <td>{article.title}</td>
                                 <td>{article.slug}</td>
                                 <td>
                                  {
                                  (article.status == 1) ? 'Active' : 'Block'
                                  }
                                  </td>
                                  <td>
                                    <Link to={`/admin/articles/edit/${article.id}`} className="btn btn-primary btn-sm">Edit</Link>
                                    <button onClick={() => deletearticle(article.id)} className="btn btn-secondary btn-sm ms-2">Delete </button>
                                  </td>
                                 </tr>
                                )
                              })
                            }
                           
                          </tbody>
                         </table>
                     </div>
                </div>
            </div>
        </div> 
        </div>
       
    </main>
    <Footer/>
    </>
  )
}

export default Show
