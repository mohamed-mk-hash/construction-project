import React, { useEffect, useState } from 'react'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import Hero from '../Common/Hero'
import { apiUrl, FileUrl } from '../Common/http';
import { Link, useParams } from 'react-router-dom'
import LatestTestimonials from '../Common/LatestTestimonials';

const ServiceDetails = () => {

  const params = useParams();
  const [service, setService] = useState([]);
  const [services, setServices] = useState([]);


    const fetchServices = async () => {
    const res = await fetch (`${apiUrl}get-services`, {
      method: 'GET'
    });

    const result = await res.json();
    setServices(result.data);

  }

  const fetchService = async () => {
    const res = await fetch (`${apiUrl}get-service/${params.id}`, {
      method: 'GET'
    });

    const result = await res.json();
    setService(result.data);

  }

    useEffect(() => {
        fetchServices()
        fetchService()
      },[]);

    return (
       <>
          <Header/>
    
         <main>
         <Hero
         preheading='Quality. Integrity. Value.  '
          Heading= {`${service.title}`}
           />
           
           <section className="section-10">

            <div className="container py-5">
            <div className="row">
              <div className="col-md-3">
                <div className="card shadow border-0 sidebar">
                  <div className="card-body px-4 py-4">
                    <h3 className="mt-2 mb-3">Our Services</h3>
                    <ul>
                      {
                        services && services.map(service => {
                          return (
                            <li key={`service-${service.id}`}>
                            <a href={`/service/${service.id}`}>
                             {service.title}
                            </a>  
                            </li>                          
                          )
                        })
                      }
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-md-9">
                <div>
                  <img src={`${FileUrl}uploads/service/large/${service.image}`} alt="" className="w-100" />
                </div>
                <h3 className="py-3">{service.title}</h3>
                <div dangerouslySetInnerHTML={{__html:service.content }}>
                </div>
              </div>
            </div>
           </div>

           </section>
           <section className="section-11 bg-light py-5">
           <LatestTestimonials/>
           </section>


          </main>

          <Footer/>
       </>
  )
}

export default ServiceDetails
