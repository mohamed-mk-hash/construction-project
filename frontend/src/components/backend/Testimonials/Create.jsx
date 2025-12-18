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
            const [comment, setComment] = useState('');
            const [isDisable, setisDisable] = useState(false);
            const [imageId, setImageId] = useState(null);
        
            const config = useMemo(() => ({
                    readonly: false,
                    placeholder: placeholder || 'Comment'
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
                 const newdata = {...data, "comment": comment, "imageId": imageId}
                 const res = await fetch(apiUrl + 'testimonials', {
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
                      navigate('/admin/testimonials');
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
                            <div className="h5">Testimonial / Create</div>
                             <Link to='/admin/services' className="btn btn-primary">Back</Link>
                        </div>
                        <hr/>
                         
                         <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="mb-3">
                                <label htmlFor="" className='form-label' >Name</label>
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
                                <label htmlFor="" className='form-label'>citation</label>
                                <input
                                   {
                                    ...register('citation', {
                                        required: "the citation is required"
                                    })
                                }
                                type="text" placeholder='citation' className={`form-control ${errors.citation && 'is-invalid'}`} />
                                  {
                                   errors.citation && <p className='invalid-feedback'>{errors.citation?.message}</p>
                                  }
                            </div>

                              <div className="mb-3">
                                <label htmlFor="" 
                                className='form-label'>stars</label>
                                  <input
                                   {
                                    ...register('stars', {
                                        required: "the stars is required"
                                    })
                                }
                                type="number" placeholder='stars' className={`form-control ${errors.stars && 'is-invalid'}`} />
                                  {
                                   errors.stars && <p className='invalid-feedback'>{errors.stars?.message}</p>
                                  }
                            </div>

                             <div className="mb-3">
                                <label htmlFor="" className='form-label'>comment</label>
                                <JoditEditor
			                   ref={editor}
			                 value={comment}
			               config={config}
			               tabIndex={1} 
			               onBlur={newComment => setComment(newComment)} 
			               onChange={newComment => {}}
		                       />
                            </div>

                            
                              <div className="mb-3">
                              <label htmlFor="" className='form-label'>Image</label>
                              <br/>
                              <input onChange={handleFile} type="file" />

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
