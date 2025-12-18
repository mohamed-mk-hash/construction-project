import React, { useState, useRef, useMemo } from 'react'
import { useForm} from "react-hook-form"
import Header from '../../Common/Header'
import Sidebar from '../../Common/Sidebar'
import Footer from '../../Common/Footer'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiUrl, token, FileUrl } from '../../Common/http'
import { toast } from 'react-toastify'

const Edit = () => {
            const editor = useRef(null);
                    const [member, setMember] = useState([]);
                    const [isDisable, setisDisable] = useState(false);
                    const [imageId, setImageId] = useState(null);
                    
            
                    const params = useParams();
        
                      const {
                        register,
                        handleSubmit,
                        formState: { errors },
                      } = useForm({
                              defaultValues: async () => {
                                    const res = await fetch(apiUrl + 'members/'+params.id, {
                                      'method' : 'GET',
                                      'headers' : {
                                        'Content-type' : 'application/json',
                                        'Accept' : 'application/json',
                                        'Authorization' : `Bearer ${token()}`
                                      }
                                    });
                                    const result = await res.json();
                                    setMember(result.data);
                                    return {
                                        name: result.data.name,
                                        job_title: result.data.job_title,
                                        linkedin_url: result.data.linkedin_url,
                                        image: result.data.image,
                                        status: result.data.status,
                                    }
                              }  
                            })
        
                    
                      const navigate = useNavigate();
                    
                       const onSubmit  = async (data) => {
                             const newdata = {...data, "imageId": imageId}
                             const res = await fetch(apiUrl + 'members/'+params.id, {
                                'method' : 'PUT',
                                'headers' : {
                                  'Content-type' : 'application/json',
                                  'Accept' : 'application/json',
                                  'Authorization' : `Bearer ${token()}`
                                }, 
                                body: JSON.stringify(newdata)
                              });
                              const result = await res.json();
                             
                              if(result.status == true) {
                                  toast.success(result.message);
                                  navigate('/admin/members');
                              } else {
                                  toast.error(result.message);
                              }
                        }
                      
                            const handleFile = async (e) => {
                              const formData = new FormData();
                              const file = e.target.files[0];
                              formData.append("image",file);
                              setisDisable(true);
                      
                              const res = await fetch(apiUrl + 'temp-images', {
                                'method' : 'POST',
                                'headers' : {
                                  'Accept' : 'application/json',
                                  'Authorization' : `Bearer ${token()}`
                                }, 
                                body: formData
                                })
                                .then(response => response.json())
                                .then(result => {
                                  setisDisable(false);
                                     if(result.status == false) {
                                      toast.error(result.errors.image[0])
                                     } else {
                                      setImageId(result.data.id);
                                     }
                                })
                      
                            }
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
                            <div className="h5">Testimonials / Edit</div>
                             <Link to='/admin/services' className="btn btn-primary">Back</Link>
                        </div>
                        <hr/>
                         
                         <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="mb-3">
                                <label htmlFor="" className='form-label' >Name</label>
                                <input 
                                {
                                    ...register('name', {
                                        required: "the name is required"
                                    })
                                }
                                
                                type="text" placeholder='name' className={`form-control ${errors.name && 'is-invalid'}`} />
                                   {
                                   errors.name && <p className='invalid-feedback'>{errors.name?.message}</p>
                                  }
                            </div>

                              <div className="mb-3">
                                <label htmlFor="" className='form-label'>job_title</label>
                                <input
                                   {
                                    ...register('job_title', {
                                        required: "the job title is required"
                                    })
                                }
                                type="text" placeholder='job_title' className={`form-control ${errors.job_title && 'is-invalid'}`} />
                                  {
                                   errors.job_title && <p className='invalid-feedback'>{errors.job_title?.message}</p>
                                  }
                            </div>

                              <div className="mb-3">
                                <label htmlFor="" 
                                className='form-label'>linkedin url</label>
                                    <input
                                   {
                                    ...register('linkedin_url', {
                                        required: "the linkedin url is required"
                                    })
                                }
                                type="text" placeholder='linkedin_url' className={`form-control ${errors.linkedin_url && 'is-invalid'}`} />
                                  {
                                   errors.linkedin_url && <p className='invalid-feedback'>{errors.linkedin_url?.message}</p>
                                  }
                            </div>

                            
                              <div className="mb-3">
                              <label htmlFor="" className='form-label'>Image</label>
                              <br/>
                              <input onChange={handleFile} type="file" />

                              </div>

                              <div className="pb-3">
                                 {
                                member.image && <img src={FileUrl+'uploads/member/small/'+member.image} alt="" />
                              }
                              </div>


                              <div className="mb-3">
                                <label htmlFor="" className='form-label'>Status</label>
                                <select className="form-control"
                                  {
                                    ...register('status', {
                                    })
                                }
                                >
                                    <option value="1">Active</option>
                                    <option value="0">Block</option>
                                </select>
                                
                            </div>

                            <button disabled={isDisable} className="btn btn-primary">Update</button>
                         </form>
                       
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

export default Edit
