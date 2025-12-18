import React, { useEffect } from 'react'
import Header from '../../Common/Header'
import Sidebar from '../../Common/Sidebar'
import Footer from '../../Common/Footer'
import { useState } from 'react'
import { apiUrl, token } from '../../Common/http'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const Show = () => {

  const [services, SetServices] = useState([]);

  const FetchService = async () => {
    const res = await fetch(apiUrl + 'services', {
      'method' : 'GET',
      'headers' : {
        'Content-type' : 'application/json',
        'Accept' : 'application/json',
        'Authorization' : `Bearer ${token()}`
      }
    });
      const result = await res.json();
      SetServices(result.data);
  }

  const deleteService = async (id) => {

    if(confirm("Are you sure you want to delete?")) {

      const res = await fetch(apiUrl + 'services/'+ id, {
      'method' : 'DELETE',
      'headers' : {
        'Content-type' : 'application/json',
        'Accept' : 'application/json',
        'Authorization' : `Bearer ${token()}`
      }
    });
      const result = await res.json();

      if(result.status == true) {
         const NewServices = services.filter(service => service.id != id)
         SetServices(NewServices);
         toast.success(result.data)
      } else {
        toast.error(result.data)
      }
    }

      
  }

  useEffect(() => {
    FetchService();
  },[]);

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
                            <div className="h5">Services</div>
                             <Link to='/admin/services/create' className="btn btn-primary">Create</Link>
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
                              services && services.map(service => {
                                return (
                                <tr key={`service-${service.id}`}>
                                 <td>{service.id}</td>
                                 <td>{service.title}</td>
                                 <td>{service.slug}</td>
                                 <td>
                                  {
                                  (service.status == 1) ? 'Active' : 'Block'
                                  }
                                  </td>
                                  <td>
                                    <Link to={`/admin/services/edit/${service.id}`} className="btn btn-primary btn-sm">Edit</Link>
                                    <button onClick={() => deleteService(service.id)} className="btn btn-secondary btn-sm ms-2">Delete </button>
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
