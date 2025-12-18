import React, { useState, useRef, useMemo, useEffect } from 'react'
import { useForm } from "react-hook-form"
import Header from '../../Common/Header'
import Sidebar from '../../Common/Sidebar'
import Footer from '../../Common/Footer'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiUrl, token, FileUrl } from '../../Common/http'
import { toast } from 'react-toastify'
import JoditEditor from 'jodit-react';

const Edit = ({ placeholder }) => {
  const editor = useRef(null);
  const [content, setContent] = useState('');
  const [project, setProject] = useState(null);
  const [isDisable, setIsDisable] = useState(false);
  const [imageId, setImageId] = useState(null);

  const config = useMemo(() => ({
    readonly: false,
    placeholder: placeholder || 'Content'
  }), [placeholder]);

  const params = useParams();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    // fetch project and populate form
    const fetchProject = async () => {
      try {
        const res = await fetch(apiUrl + 'projects/' + params.id, {
          method: 'GET',
          headers: {
            'Content-type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${token()}`
          }
        });
        const result = await res.json();
        if (result?.data) {
          setProject(result.data);
          setContent(result.data.content || '');
          // set imageId to null so we only send imageId if user uploads new image
          setImageId(null);
          reset({
            title: result.data.title || '',
            slug: result.data.slug || '',
            short_desc: result.data.short_desc || '',
            content: result.data.content || '',
            construction_type: result.data.construction_type || '',
            sector: result.data.sector || '',
            location: result.data.location || '',
            image: result.data.image || '',
            status: typeof result.data.status !== 'undefined' ? String(result.data.status) : '1',
          });
        } else {
          toast.error('Project not found');
        }
      } catch (err) {
        console.error(err);
        toast.error('Failed to fetch project');
      }
    };
    fetchProject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id, reset]);

  const onSubmit = async (data) => {
    // include content (from editor) and imageId (if new image uploaded)
    const newdata = { ...data, content, imageId };
    try {
      const res = await fetch(apiUrl + 'projects/' + params.id, {
        method: 'PUT',
        headers: {
          'Content-type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token()}`
        },
        body: JSON.stringify(newdata)
      });
      const result = await res.json();
      if (result.status === true) {
        toast.success(result.message);
        navigate('/admin/projects');
      } else {
        toast.error(result.message || 'Update failed');
      }
    } catch (err) {
      console.error(err);
      toast.error('Update request failed');
    }
  }

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);
    setIsDisable(true);

    try {
      const res = await fetch(apiUrl + 'temp-images', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token()}`
        },
        body: formData
      });
      const result = await res.json();
      setIsDisable(false);
      if (result.status === false) {
        // backend returns errors object
        if (result.errors && result.errors.image) {
          toast.error(result.errors.image[0]);
        } else {
          toast.error(result.message || 'Image upload failed');
        }
      } else {
        setImageId(result.data.id); // use new uploaded image id on submit
        // update local project preview to show newly uploaded file if backend returns a preview path:
        if (result.data && result.data.path) {
          setProject(prev => ({ ...(prev || {}), image: result.data.path }));
        }
      }
    } catch (err) {
      setIsDisable(false);
      console.error(err);
      toast.error('Image upload failed');
    }
  }

  return (
    <>
      <Header />
      <main>
        <div className="container my-5">
          <div className="row">
            <div className="col-md-3">
              <Sidebar />
            </div>

            <div className="col-md-9 ">
              <div className="card shadow border-0">
                <div className="card-body p-4">

                  <div className="d-flex justify-content-between">
                    <div className="h5">Project / Edit</div>
                    <Link to='/admin/projects' className="btn btn-primary">Back</Link>
                  </div>
                  <hr />

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                      <label className='form-label'>Title</label>
                      <input
                        {...register('title', { required: "the title is required" })}
                        type="text"
                        placeholder='Title'
                        className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                      />
                      {errors.title && <p className='invalid-feedback'>{errors.title?.message}</p>}
                    </div>

                    <div className="mb-3">
                      <label className='form-label'>Slug</label>
                      <input
                        {...register('slug', { required: "the slug is required" })}
                        type="text"
                        placeholder='Slug'
                        className={`form-control ${errors.slug ? 'is-invalid' : ''}`}
                      />
                      {errors.slug && <p className='invalid-feedback'>{errors.slug?.message}</p>}
                    </div>

                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className='form-label'>Location</label>
                          <input
                            {...register('location')}
                            type="text"
                            placeholder='Location'
                            className="form-control"
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className='form-label'>Construction Type</label>
                          <select
                            {...register('construction_type')}
                            className="form-control"
                          >
                            <option value="">Construction Type</option>
                            <option value="Residential Construction">Residential Construction</option>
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
                          <label className='form-label'>Sector</label>
                          <select
                            {...register('sector')}
                            className="form-control"
                          >
                            <option value="">Sector Type</option>
                            <option value="Health">Health</option>
                            <option value="Education">Education</option>
                            <option value="Corporate">Corporate</option>
                          </select>
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className='form-label'>Status</label>
                          <select
                            {...register('status')}
                            className="form-control"
                          >
                            <option value="1">Active</option>
                            <option value="0">Block</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className='form-label'>Short description</label>
                      <textarea
                        className="form-control"
                        placeholder='Short Description'
                        {...register('short_desc')}
                        rows={4}
                      ></textarea>
                    </div>

                    <div className="mb-3">
                      <label className='form-label'>Content</label>
                      <JoditEditor
                        ref={editor}
                        value={content}
                        config={config}
                        tabIndex={1}
                        onBlur={newContent => setContent(newContent)}
                        onChange={() => { }}
                      />
                    </div>

                    <div className="mb-3">
                      <label className='form-label'>Image</label>
                      <br />
                      <input onChange={handleFile} type="file" />
                    </div>

                    <div className="pb-3">
                      {project && project.image &&
                        // if backend uses filename, build path; if temp upload returned path we kept it
                        <img
                          src={project.image.startsWith('http') ? project.image : (FileUrl + 'uploads/projects/small/' + project.image)}
                          alt=""
                          style={{ maxWidth: '220px', display: 'block' }}
                        />
                      }
                    </div>

                    <button disabled={isDisable} className="btn btn-primary">Update</button>
                  </form>

                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </>
  )
}

export default Edit
