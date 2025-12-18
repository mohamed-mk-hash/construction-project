import React, { useEffect, useState } from 'react'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import Hero from '../Common/Hero'
import { apiUrl, FileUrl } from '../Common/http';
import { Link } from 'react-router-dom';

const Projects = () => {

  
      const [project, setProject] = useState([]);
      const fetchProjects = async () => {
    
           const res = await fetch(apiUrl + 'get-projects', {
              'method' : 'GET',
            });
            const result = await res.json();
            console.log(result)
            setProject(result.data)
      }
    
      useEffect(() => {
        fetchProjects()
      },[]);

  return (
    
    <>
    <Header/>
     <main>

    {/* Hero */}
    
     <Hero
  preheading="Quality. Integrity. Value.  "
  Heading={
    <>
     Our Projects
    </>
  }
  text={
    <>
      We excel at transforming visions into reality <br />
      through outstanding craftsmanship and precise.
    </>
  }
/>

    {/* Our Project */}

<section className="section-5 bg-light py-5">
          <div className="container py-5">
            <div className="section-header text-center">
              <span>our projects</span>
              <h2>Discover our diverse range of projects</h2>
              <p>
                We offer a diverse array of construction services, spanning
                residential, commercial, and industrial projects.
              </p>
            </div>
            <div className="row pt-5">
                     {
                     project && project.map(project => {
                            return (
                                <div className="col-md-4 col-lg-4">
                    <div className="item">
                      <div className="service-image">
                        <img src={`${FileUrl}uploads/projects/small/${project.image}`} alt="" className="w-100" />
                      </div>
                      <div className="service-body">
                        <div className="service-title">
                          <h3>{project.title}</h3>
                        </div>
    
                        <div className="service-content">
                          <p>
                           {project.short_desc}
                          </p>
                        </div>
                        <Link to={`/project/${project.id}`} className="btn btn-primary small">
                        Read More
                        </Link>
                      </div>
                    </div>
                  </div>
                            )
                        })
                    }             
            </div>
          </div>
        </section>
     </main>
    <Footer/>
    </>
    
  )
}

export default Projects