import React, { useEffect, useState } from 'react'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import Hero from '../Common/Hero'
import { apiUrl, FileUrl } from '../Common/http';
import { Link } from 'react-router-dom';
const Servicess = () => {

      const [service, setService] = useState([]);
    const fetchAllServices = async () => {
  
         const res = await fetch(apiUrl + 'get-services', {
            'method' : 'GET',
          });
          const result = await res.json();
          console.log(result)
          setService(result.data)
    }
  
    useEffect(() => {
      fetchAllServices()
    },[]);

  return (
    <>
    <Header/>
    
    {/* Hero */}

    <Hero
  preheading="Quality. Integrity. Value.  "
  Heading={
    <>
     Services
    </>
  }
  text={
    <>
      We excel at transforming visions into reality <br />
      through outstanding craftsmanship and precise.
    </>
  }
/>

     {/* Our Services */}
 
      <section className="section-3 bg-light py-5">
          <div className="container py-5">
            <div className="section-header text-center">
              <span>our services</span>
              <h2>Our construction services</h2>
              <p>
                We offer a diverse array of construction services, spanning
                residential, commercial, and industrial projects.
              </p>
            </div>
            <div className="row pt-5">
                {
                           service && service.map(service => {
                                  return (
                                 <div className="col-md-3 col-lg-4">
                            <div className="item">
                            <div className="service-image">
                              <img src={`${FileUrl}uploads/service/small/${service.image}`} alt="" className="w-100" />
                              </div>
                              <div className="service-body">
                              <div className="service-title">
                                 <h3>{service.title}</h3>
                                 </div>
                  
                                <div className="service-content">
                                 <p>
                                   {service.short_desc}
                                  </p>
                                  </div>
                               <Link to={`/service/${service.id}`} className="btn btn-primary small">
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

    <Footer/>
    </>
  )
}

export default Servicess