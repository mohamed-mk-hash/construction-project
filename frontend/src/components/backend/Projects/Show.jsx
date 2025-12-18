import React, { useEffect, useState } from 'react'
import Header from '../../Common/Header'
import Sidebar from '../../Common/Sidebar'
import Footer from '../../Common/Footer'
import { apiUrl, token } from '../../Common/http'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'
const Show = () => {

     const [projects, SetProjects] = useState([]);
    
      const FetchProjects = async () => {
        const res = await fetch(apiUrl + 'projects', {
          'method' : 'GET',
          'headers' : {
            'Content-type' : 'application/json',
            'Accept' : 'application/json',
            'Authorization' : `Bearer ${token()}`
          }
        });
          const result = await res.json();
          SetProjects(result.data);
      }

      const deleteProject = async (id) => {
          if(confirm("Are you sure you want to delete?")) {
            const res = await fetch(apiUrl + 'projects/'+id, {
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
                   const NewProjecets = projects.filter(projects => projects.id != id)
                   SetProjects(NewProjecets);
                } 
          }
      }

      useEffect(()=> {
       FetchProjects();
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
                            <div className="h5">Projects</div>
                             <Link to='/admin/projects/create' className="btn btn-primary">Create</Link>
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
                              projects && projects.map(project => {
                                return (
                                <tr key={`project-${project.id}`}>
                                 <td>{project.id}</td>
                                 <td>{project.title}</td>
                                 <td>{project.slug}</td>
                                 <td>
                                  {
                                  (project.status == 1) ? 'Active' : 'Block'
                                  }
                                  </td>
                                  <td>
                                    <Link to={`/admin/projects/edit/${project.id}`} className="btn btn-primary btn-sm">Edit</Link>
                                    <button onClick={() => deleteProject(project.id)} className="btn btn-secondary btn-sm ms-2">Delete </button>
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
