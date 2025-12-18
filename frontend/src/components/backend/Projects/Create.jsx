import React, { useMemo, useRef, useState } from 'react'
import Header from '../../Common/Header'
import Sidebar from '../../Common/Sidebar'
import Footer from '../../Common/Footer'
import { Link, useNavigate } from 'react-router-dom'
import { apiUrl, token } from '../../Common/http'
import { useForm} from "react-hook-form"
import { toast } from 'react-toastify'
import JoditEditor from 'jodit-react';

const Create = ({placeholder}) => {
    const editor = useRef(null);
	const [content, setContent] = useState('');
    const [isDisable, setisDisable] = useState(false);
    const [imageId, setImageId] = useState(null);

    const config = useMemo(() => ({
			readonly: false,
			placeholder: placeholder || 'Content'
		}),
		[placeholder]
	);

    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const navigate = useNavigate();

   const onSubmit  = async (data) => {
         const newdata = {...data, "content": content, "imageId": imageId}
         const res = await fetch(apiUrl + 'projects', {
            'method' : 'POST',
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
              navigate('/admin/projects');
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
                            <div className="h5">Project / Create</div>
                             <Link to='/admin/projects' className="btn btn-primary">Back</Link>
                        </div>
                        <hr/>
                         
                         <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="mb-3">
                                <label htmlFor="" className='form-label' >Title</label>
                                <input 
                                {
                                    ...register('title', {
                                        required: "the title is required"
                                    })
                                }
                                
                                type="text" placeholder='Title' className={`form-control ${errors.title && 'is-invalid'}`} />
                                   {
                                   errors.title && <p className='invalid-feedback'>{errors.title?.message}</p>
                                  }
                            </div>

                              <div className="mb-3">
                                <label htmlFor="" className='form-label'>Slug</label>
                                <input
                                   {
                                    
                                    ...register('slug', {
                                        required: "the slug is required"
                                    })
                                }
                                type="text" placeholder='slug' className={`form-control ${errors.slug && 'is-invalid'}`} />
                                  {
                                   errors.slug && <p className='invalid-feedback'>{errors.slug?.message}</p>
                                  }
                            </div>

                            <div className="row">
                                <div className="col-md-6">
                                   <div className="mb-3">
                                <label htmlFor="" className='form-label'>Location</label>
                                <input
                                   {
                                    ...register('location')
                                }
                                type="text" placeholder='Location' className={`form-control`} />
                                  
                            </div>
                                </div>
                           

                                <div className="col-md-6">
                                  <div className="mb-3">
                                <label htmlFor="" className='form-label'>Construction Type</label>

                                <select class="form-control"
                                 {
                                    ...register('construction_type')
                                }
                                >
                                    <option value="" disabled selected>Construction Type</option>
                                    <option value="Resendtial Construction">Resendtial Construction</option>
                                    <option value="Commercial Construction">Commercial Construction</option>
                                    <option value="Industrial Construction">Industrial Construction</option>
                                    <option value="Infrastructure Construction">Infrastructure Construction</option>
                                </select>
                                
                                  
                            </div>
                                </div>
                              </div>

                               <div className="row">
                                <div className="col-md-6">
                                   <div className="mb-3">
                                <label htmlFor="" className='form-label'>Sector</label>
                              
                                <select class="form-control"
                                 {
                                    ...register('sector')
                                }
                                >
                                    <option value="" disabled selected>Sector Type</option>
                                    <option value="Health">Health</option>
                                    <option value="Education">Education</option>
                                    <option value="Corporate">Corporate</option>
                                </select>
                                  
                            </div>
                                </div>
                           

                                <div className="col-md-6">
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
                                </div>
                              </div>

                              <div className="mb-3">
                                <label htmlFor="" 
                                className='form-label'>Short description</label>
                                <textarea className="form-control" placeholder='Short Description'  
                                    {
                                    ...register('short_desc', {
                                    })
                                }
                                rows={4}></textarea>
                            </div>

                             <div className="mb-3">
                                <label htmlFor="" className='form-label'>Content</label>
                                <JoditEditor
			                   ref={editor}
			                 value={content}
			               config={config}
			               tabIndex={1} 
			               onBlur={newContent => setContent(newContent)} 
			               onChange={newContent => {}}
		                       />
                            </div>

                            
                              <div className="mb-3">
                              <label htmlFor="" className='form-label'>Image</label>
                              <br/>
                              <input onChange={handleFile} type="file" />

                              </div>


                             

                            <button disabled={isDisable} className="btn btn-primary">Submit</button>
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

export default Create
