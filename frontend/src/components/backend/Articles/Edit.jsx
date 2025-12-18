import React, { useState, useRef, useMemo } from 'react'
import { useForm} from "react-hook-form"
import Header from '../../Common/Header'
import Sidebar from '../../Common/Sidebar'
import Footer from '../../Common/Footer'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiUrl, token, FileUrl } from '../../Common/http'
import { toast } from 'react-toastify'
import JoditEditor from 'jodit-react';

const Edit = ({placeholder}) => {

        const editor = useRef(null);
                const [content, setContent] = useState('');
                const [article, setArticle] = useState([]);
                const [isDisable, setisDisable] = useState(false);
                const [imageId, setImageId] = useState(null);
                
        
        
                const config = useMemo(() => ({
                        readonly: false,
                        placeholder: placeholder || 'Content'
                    }),
                    [placeholder]
                );
                const params = useParams();
    
                  const {
                    register,
                    handleSubmit,
                    formState: { errors },
                  } = useForm({
                          defaultValues: async () => {
                                const res = await fetch(apiUrl + 'articles/'+params.id, {
                                  'method' : 'GET',
                                  'headers' : {
                                    'Content-type' : 'application/json',
                                    'Accept' : 'application/json',
                                    'Authorization' : `Bearer ${token()}`
                                  }
                                });
                                const result = await res.json();
                                setArticle(result.data);
                                setContent(result.data.content)
                                return {
                                    title: result.data.title,
                                    slug: result.data.slug,
                                    author: result.data.author,
                                    content: result.data.content,
                                    image: result.data.image,
                                    status: result.data.status,
                                }
                          }  
                        })
    
                
                  const navigate = useNavigate();
                
                   const onSubmit  = async (data) => {
                         const newdata = {...data, "content": content, "imageId": imageId}
                         const res = await fetch(apiUrl + 'articles/'+params.id, {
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
                              navigate('/admin/articles');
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
                            <div className="h5">Article / Edit</div>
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
                                <label htmlFor="" className='form-label'>Slug</label>
                                <input
                                   {
                                    ...register('slug', {
                                        required: "the Slug is required"
                                    })
                                }
                                type="text" placeholder='Slug' className={`form-control ${errors.Slug && 'is-invalid'}`} />
                                  {
                                   errors.Slug && <p className='invalid-feedback'>{errors.Slug?.message}</p>
                                  }
                            </div>

                              <div className="mb-3">
                                <label htmlFor="" 
                                className='form-label'>Author</label>
                                    <input
                                   {
                                    ...register('author', {
                                        required: "the Author is required"
                                    })
                                }
                                type="text" placeholder='Author' className={`form-control ${errors.Author && 'is-invalid'}`} />
                                  {
                                   errors.Author && <p className='invalid-feedback'>{errors.Author?.message}</p>
                                  }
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

                              <div className="pb-3">
                                 {
                                article.image && <img src={FileUrl+'uploads/articles/small/'+article.image} alt="" />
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
