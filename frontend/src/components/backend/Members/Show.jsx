import React, { useEffect, useState } from 'react'
import Header from '../../Common/Header'
import Sidebar from '../../Common/Sidebar'
import Footer from '../../Common/Footer'
import { apiUrl, token } from '../../Common/http'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'


const Show = () => {

   const [member, SetMember] = useState([]);
          
            const FetchMembers = async () => {
              const res = await fetch(apiUrl + 'members', {
                'method' : 'GET',
                'headers' : {
                  'Content-type' : 'application/json',
                  'Accept' : 'application/json',
                  'Authorization' : `Bearer ${token()}`
                }
              });
                const result = await res.json();
                SetMember(result.data);
            }
      
            const deleteMember = async (id) => {
                if(confirm("Are you sure you want to delete?")) {
                  const res = await fetch(apiUrl + 'members/'+id, {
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
                         const NewProjecets = member.filter(members => members.id != id)
                         SetMember(NewProjecets);
                      } 
                }
            }
      
            useEffect(()=> {
             FetchMembers();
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
                            <div className="h5">Members</div>
                             <Link to='/admin/members/create' className="btn btn-primary">Create</Link>
                        </div>
                        <hr/>
                        
                         <table className="table table-striped">
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Name</th>
                              <th>Job_title</th>
                              <th>Status</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {
                              member && member.map(member => {
                                return (
                                <tr key={`member-${member.id}`}>
                                 <td>{member.id}</td>
                                 <td>{member.name}</td>
                                 <td>{member.job_title}</td>
                                 <td>
                                  {
                                  (member.status == 1) ? 'Active' : 'Block'
                                  }
                                  </td>
                                  <td>
                                    <Link to={`/admin/members/edit/${member.id}`} className="btn btn-primary btn-sm">Edit</Link>
                                    <button onClick={() => deleteMember(member.id)} className="btn btn-secondary btn-sm ms-2">Delete </button>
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
