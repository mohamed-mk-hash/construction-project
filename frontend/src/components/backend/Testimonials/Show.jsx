import React, { useEffect, useState } from 'react'
import Header from '../../Common/Header'
import Sidebar from '../../Common/Sidebar'
import Footer from '../../Common/Footer'
import { apiUrl, token } from '../../Common/http'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'

const Show = () => {

   const [testimonial, SetTestimonial] = useState([]);
          
            const FetchTestimonials = async () => {
              const res = await fetch(apiUrl + 'testimonials', {
                'method' : 'GET',
                'headers' : {
                  'Content-type' : 'application/json',
                  'Accept' : 'application/json',
                  'Authorization' : `Bearer ${token()}`
                }
              });
                const result = await res.json();
                SetTestimonial(result.data);
            }
      
            const deleteTestimonial = async (id) => {
                if(confirm("Are you sure you want to delete?")) {
                  const res = await fetch(apiUrl + 'testimonials/'+id, {
                'method' : 'DELETE',
                'headers' : {
                  'Content-type' : 'application/json',
                  'Accept' : 'application/json',
                  'Authorization' : `Bearer ${token()}`
                }
              });
                const result = await res.json();
      
                if(result.status == true) {
                         toast.success(result.data)
                         const NewProjecets = testimonial.filter(testimonials => testimonials.id != id)
                         SetTestimonial(NewProjecets);
                      } 
                }
            }
      
            useEffect(()=> {
             FetchTestimonials();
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
                            <div className="h5">testimonials</div>
                             <Link to='/admin/testimonials/create' className="btn btn-primary">Create</Link>
                        </div>
                        <hr/>
                        
                         <table className="table table-striped">
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Name</th>
                              <th>Citation</th>
                              <th>Status</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {
                              testimonial && testimonial.map(testimonial => {
                                return (
                                <tr key={`testimonial-${testimonial.id}`}>
                                 <td>{testimonial.id}</td>
                                 <td>{testimonial.title}</td>
                                 <td>{testimonial.citation}</td>
                                 <td>
                                  {
                                  (testimonial.status == 1) ? 'Active' : 'Block'
                                  }
                                  </td>
                                  <td>
                                    <Link to={`/admin/testimonials/edit/${testimonial.id}`} className="btn btn-primary btn-sm">Edit</Link>
                                    <button onClick={() => deleteTestimonial(testimonial.id)} className="btn btn-secondary btn-sm ms-2">Delete </button>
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
