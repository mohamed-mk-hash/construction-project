import React, { useEffect, useState } from 'react'
import {Pagination} from 'swiper/modules';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Icon1 from "../../assets/images/icon-1.svg";
import Icon2 from "../../assets/images/icon-2.svg";
import Icon3 from "../../assets/images/icon-3.svg";
import AvatarImg1 from '../../assets/images/author-1.jpg'
import AvatarImg2 from '../../assets/images/author-2.jpg'
import AvatarImg3 from '../../assets/images/author-3.jpg'
import AvatarImg4 from '../../assets/images/author-4.jpg'
import { apiUrl, FileUrl } from '../Common/http';

const LatestTestimonials = () => {

          const [testimonial, setTestimonials] = useState([]);
        useEffect(() => {
  const fetchAllTestimonials = async () => {
    const res = await fetch(apiUrl + 'get-testimonials', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    });
    const result = await res.json();
    console.log(result); 
    setTestimonials(result.data || []);
  };

  fetchAllTestimonials();
}, []);


  return (
   <section className="section-6 py-5">
  <div className="container">
    <div className="section-header text-center">
      <span>Testimonials</span>
      <h2>What people are saying about us</h2>
      <p>
        We offer a diverse array of construction services, spanning
        residential, commercial, and industrial projects.
      </p>
    </div>

    <Swiper
      modules={[Pagination]}
      spaceBetween={50}
      slidesPerView={3}
      pagination={{ clickable: true }}
    >
      {testimonial && testimonial.map((testimonial) => (
        <SwiperSlide key={testimonial.id}>
          <div className="card shadow border-0">
            <div className="card-body p-5">
              
              {/* Stars */}
              <div className="rating">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    className="bi bi-star-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                  </svg>
                ))}
              </div>

              {/* Comment */}
              <div className="content pt-4 pb-4">
                <p>{testimonial.comment}</p>
              </div>

              <hr/>

              {/* Author */}
              <div className="d-flex meta">
                <div>
                  <img 
                    src={testimonial.image ? `${FileUrl}uploads/testimonial/small/${testimonial.image}` : AvatarImg1} 
                    alt={testimonial.title} 
                    width={50} 
                  />
                </div>
                <div className="ps-3">
                  <div className="name">{testimonial.title}</div>
                  <div>{testimonial.citation}</div>
                </div>
              </div>

            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
</section>

  )
}

export default LatestTestimonials
