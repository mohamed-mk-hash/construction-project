import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/frontend/Home";
import About from "./components/frontend/About";
import "./assets/css/style.scss";
import Servicess from "./components/frontend/Servicess";
import Projects from "./components/frontend/Projects";
import Blogs from "./components/frontend/Blogs";
import ContactUs from "./components/frontend/ContactUs";
import Login from "./components/backend/Loginn";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Dashboard from "./components/backend/Dashboard";
import RequireAuth from "./components/Common/RequireAuth";
import { default as ShowService } from "./components/backend/Services/Show";
import { default as CreateService } from "./components/backend/Services/Create";
import { default as EditService } from "./components/backend/Services/Edit";

import { default as ShowProjects } from "./components/backend/Projects/Show";
import { default as CreateProject } from "./components/backend/Projects/Create";
import { default as EditProjects } from "./components/backend/Projects/Edit";

import { default as ShowArticles } from "./components/backend/Articles/Show";
import { default as CreateArticles } from "./components/backend/Articles/Create";
import { default as EditArticles } from "./components/backend/Articles/Edit";

import { default as Showtestimonials } from "./components/backend/Testimonials/Show";
import { default as CreateTestimonials } from "./components/backend/Testimonials/Create";
import { default as EditTestimonials } from "./components/backend/Testimonials/Edit";

import { default as Showmembers } from "./components/backend/Members/Show";
import { default as CreateMembers } from "./components/backend/Members/Create";
import { default as EditMembers } from "./components/backend/Members/Edit";

import ServiceDetails from "./components/frontend/ServiceDetails";

import ProjectDetails from "./components/frontend/ProjectDetails";

import BlogDetails from "./components/frontend/BlogDetails";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Servicess />} />
          <Route path="/service/:id" element={<ServiceDetails />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/admin/login" element={<Login />} />

          <Route
            path="/admin/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/services"
            element={
              <RequireAuth>
                <ShowService />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/services/create"
            element={
              <RequireAuth>
                <CreateService />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/services/edit/:id"
            element={
              <RequireAuth>
                <EditService />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/projects"
            element={
              <RequireAuth>
                <ShowProjects />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/projects/create"
            element={
              <RequireAuth>
                <CreateProject />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/projects/edit/:id"
            element={
              <RequireAuth>
                <EditProjects />
              </RequireAuth>
            }
          />
          
          <Route
            path="/admin/articles"
            element={
              <RequireAuth>
                <ShowArticles />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/articles/create"
            element={
              <RequireAuth>
                <CreateArticles />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/articles/edit/:id"
            element={
              <RequireAuth>
                <EditArticles />
              </RequireAuth>
            }
          />

        <Route
            path="/admin/testimonials"
            element={
              <RequireAuth>
                <Showtestimonials />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/testimonials/create"
            element={
              <RequireAuth>
                <CreateTestimonials />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/testimonials/edit/:id"
            element={
              <RequireAuth>
                <EditTestimonials />
              </RequireAuth>
            }
          />

           <Route
            path="/admin/members"
            element={
              <RequireAuth>
                <Showmembers />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/members/create"
            element={
              <RequireAuth>
                <CreateMembers />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/members/edit/:id"
            element={
              <RequireAuth>
                <EditMembers />
              </RequireAuth>
            }
          />
        </Routes>
        
        
      </BrowserRouter>

      <ToastContainer position="top-center" />
    </>
  );
}

export default App;
