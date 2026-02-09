// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Career.css";

// import axios from "axios";

// import Prefooter from "../footer/Prefooter";
// import Footer from "../footer/Footer";
// import Navbartoplogo from "../navbar/Navbartoplogo";
// const Careers = () => {
//   const navigate = useNavigate();
//   return (
//     <>
//       <Navbartoplogo />

//       <div className="career-page">
//         <div className="career-header">
//           <span className="open-badge">OPEN ROLES</span>
//           <h1>Join our team</h1>
//         </div>

//         <div className="filter">
//           <select>
//             <option>All</option>
//             <option>Marketing</option>
//             <option>Design</option>
//             <option>Engineering</option>
//           </select>
//         </div>

//         <div className="job-card">
//           <div className="job-card-header">
//             <div className="title-wrap">
//               <h2>Customer Success Manager</h2>
//               <span className="tag-glow">MARKETING</span>
//             </div>
//             <span className="date">Nov 6, 2025</span>
//           </div>

//           <p className="description">
//             Help teams succeed with Taskin from day one. You’ll guide new
//             customers through onboarding, collect insights, and turn feedback
//             into meaningful improvements. You care about people, and you thrive
//             on helping them do their best work.
//           </p>

//           <div className="meta">
//             <span>📍London + UK event cities (night work required)</span>
//             {/* <span>⏱ Full-time</span> */}
//             {/* <span>📊 Senior</span> */}
//           </div>

//           <button
//             className="apply-btn"
//             onClick={() => navigate("/apply/event-manager")}
//           >
//             Apply Now
//           </button>
//         </div>

//         <div className="job-card">
//           <div className="job-card-header">
//             <div className="title-wrap">
//               <h2>Promoter</h2>
//               <span className="tag-glow">MARKETING</span>
//             </div>
//             <span className="date">Nov 6, 2025</span>
//           </div>

//           <p className="description">
//             Help teams succeed with Taskin from day one. You’ll guide new
//             customers through onboarding, collect insights, and turn feedback
//             into meaningful improvements. You care about people, and you thrive
//             on helping them do their best work.
//           </p>

//           <div className="meta">
//              <span>📍London + UK event cities (night work required)</span>
            
//           </div>

//           <button
//             className="apply-btn"
//             onClick={() => navigate("/apply/promoter")}
//           >
//             Apply Now
//           </button>
//         </div>

//          <div className="job-card">
//           <div className="job-card-header">
//             <div className="title-wrap">
//               <h2>Summer Internship</h2>
//               <span className="tag-glow">MARKETING</span>
//             </div>
//             <span className="date">Nov 6, 2025</span>
//           </div>

//           <p className="description">
//             Help teams succeed with Taskin from day one. You’ll guide new
//             customers through onboarding, collect insights, and turn feedback
//             into meaningful improvements. You care about people, and you thrive
//             on helping them do their best work.
//           </p>

//           <div className="meta">
//              <span>📍London + UK event cities (night work required)</span>
            
//           </div>

//           <button
//             className="apply-btn"
//             onClick={() => navigate("/apply/summer-internship")}
//           >
//             Apply Now
//           </button>
//         </div>
//         {/* content-creater */}

//          <div className="job-card">
//           <div className="job-card-header">
//             <div className="title-wrap">
//               <h2>content-creator</h2>
//               <span className="tag-glow">MARKETING</span>
//             </div>
//             <span className="date">Nov 6, 2025</span>
//           </div>

//           <p className="description">
//             Help teams succeed with Taskin from day one. You’ll guide new
//             customers through onboarding, collect insights, and turn feedback
//             into meaningful improvements. You care about people, and you thrive
//             on helping them do their best work.
//           </p>

//           <div className="meta">
//              <span>📍London + UK event cities (night work required)</span>
            
//           </div>

//           <button
//             className="apply-btn"
//             onClick={() => navigate("/apply/content-creator")}
//           >
//             Apply Now
//           </button>
//         </div>
//           {/* photographer-videographer */}
//          <div className="job-card">
//           <div className="job-card-header">
//             <div className="title-wrap">
//               <h2>Photographer / Videographer</h2>
//               <span className="tag-glow">MARKETING</span>
//             </div>
//             <span className="date">Nov 6, 2025</span>
//           </div>

//           <p className="description">
//             Help teams succeed with Taskin from day one. You’ll guide new
//             customers through onboarding, collect insights, and turn feedback
//             into meaningful improvements. You care about people, and you thrive
//             on helping them do their best work.
//           </p>

//           <div className="meta">
//              <span>📍London + UK event cities (night work required)</span>
            
//           </div>

//           <button
//             className="apply-btn"
//             onClick={() => navigate("/apply/photographer-videographer")}
//           >
//             Apply Now
//           </button>
//         </div>

//          {/* Graphic Designer */}

//          <div className="job-card">
//           <div className="job-card-header">
//             <div className="title-wrap">
//               <h2>Graphic Designer</h2>
//               <span className="tag-glow">MARKETING</span>
//             </div>
//             <span className="date">Nov 6, 2025</span>
//           </div>

//           <p className="description">
//             Help teams succeed with Taskin from day one. You’ll guide new
//             customers through onboarding, collect insights, and turn feedback
//             into meaningful improvements. You care about people, and you thrive
//             on helping them do their best work.
//           </p>

//           <div className="meta">
//              <span>📍London + UK event cities (night work required)</span>
            
//           </div>

//           <button
//             className="apply-btn"
//             onClick={() => navigate("/apply/graphic-designer")}
//           >
//             Apply Now
//           </button>
//         </div>

//          {/* Video Editor */}
//            <div className="job-card">
//           <div className="job-card-header">
//             <div className="title-wrap">
//               <h2>Video Editor </h2>
//               <span className="tag-glow">MARKETING</span>
//             </div>
//             <span className="date">Nov 6, 2025</span>
//           </div>

//           <p className="description">
//             Help teams succeed with Taskin from day one. You’ll guide new
//             customers through onboarding, collect insights, and turn feedback
//             into meaningful improvements. You care about people, and you thrive
//             on helping them do their best work.
//           </p>

//           <div className="meta">
//              <span>📍London + UK event cities (night work required)</span>
            
//           </div>

//           <button
//             className="apply-btn"
//             onClick={() => navigate("/apply/video-editor")}
//           >
//             Apply Now
//           </button>
//         </div>
//          {/* Artist & Talent Booker */}

//          <div className="job-card">
//           <div className="job-card-header">
//             <div className="title-wrap">
//               <h2>Artist & Talent Booker </h2>
//               <span className="tag-glow">MARKETING</span>
//             </div>
//             <span className="date">Nov 6, 2025</span>
//           </div>

//           <p className="description">
//             Help teams succeed with Taskin from day one. You’ll guide new
//             customers through onboarding, collect insights, and turn feedback
//             into meaningful improvements. You care about people, and you thrive
//             on helping them do their best work.
//           </p>

//           <div className="meta">
//              <span>📍London + UK event cities (night work required)</span>
            
//           </div>

//           <button
//             className="apply-btn"
//             onClick={() => navigate("/apply/artist-talent-booker")}
//           >
//             Apply Now
//           </button>
//         </div>
//          {/*Partnerships & Sponsorship Manager */}
//            <div className="job-card">
//           <div className="job-card-header">
//             <div className="title-wrap">
//               <h2>Partnerships & Sponsorship Manager </h2>
//               <span className="tag-glow">MARKETING</span>
//             </div>
//             <span className="date">Nov 6, 2025</span>
//           </div>

//           <p className="description">
//             Help teams succeed with Taskin from day one. You’ll guide new
//             customers through onboarding, collect insights, and turn feedback
//             into meaningful improvements. You care about people, and you thrive
//             on helping them do their best work.
//           </p>

//           <div className="meta">
//              <span>📍London + UK event cities (night work required)</span>
            
//           </div>

//           <button
//             className="apply-btn"
//             onClick={() => navigate("/apply/partnerships-sponsorship-manager")}
//           >
//             Apply Now
//           </button>
//         </div>

//            {/* Web & Digital Account Manager */}
//           <div className="job-card">
//           <div className="job-card-header">
//             <div className="title-wrap">
//               <h2> Web & Digital Account Manager </h2>
//               <span className="tag-glow">MARKETING</span>
//             </div>
//             <span className="date">Nov 6, 2025</span>
//           </div>

//           <p className="description">
//             Help teams succeed with Taskin from day one. You’ll guide new
//             customers through onboarding, collect insights, and turn feedback
//             into meaningful improvements. You care about people, and you thrive
//             on helping them do their best work.
//           </p>

//           <div className="meta">
//              <span>📍London + UK event cities (night work required)</span>
            
//           </div>

//           <button
//             className="apply-btn"
//             onClick={() => navigate("/apply/web-digital-account-manager")}
//           >
//             Apply Now
//           </button>
//         </div>
//       </div>

//       <Prefooter />
//       <Footer />
//     </>
//   );
// };

// export default Careers;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Career.css";

import Prefooter from "../footer/Prefooter";
import Footer from "../footer/Footer";
import Navbartoplogo from "../navbar/Navbartoplogo";

const Careers = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");

  const jobs = [
    {
      title: "Customer Success Manager",
      description:"Lead and deliver Lowercase Events nights from start to finish—owning operations on the ground, coordinating teams and talent, and making sure every event runs smoothly from doors open to close.",
      tag: "Marketing",
      date: "Nov 6, 2025",
      location: "📍London + UK event cities (night work required)",
      route: "/apply/event-manager",
    },
    {
      title: "Promoter",
      tag: "Marketing",
      date: "Nov 6, 2025",
      description:"Build student communities and power the buzz behind Lowercase Events—promoting nights, driving ticket sales, and repping the brand on campus and at events.",
      location: "📍London + UK event cities (night work required)",
      route: "/apply/promoter",
    },
    {
      title: "Summer Internship",
      tag: "Marketing",
      date: "Nov 6, 2025",
      description:"A hands-on summer internship supporting campaigns, Freshers planning, and live event launches—get real experience across marketing, ops, and growth.",
      location: "📍London + UK event cities (night work required)",
      route: "/apply/summer-internship",
    },
    {
      title: "Content Creator",
      tag: "Marketing",
      date: "Nov 6, 2025",
      description:"Create social-first content that captures the energy of Lowercase—filming live moments, DJ sets, and crowd vibes to shape how the brand shows up online",
      location: "📍London + UK event cities (night work required)",
      route: "/apply/content-creator",
    },
    {
      title: "Photographer / Videographer",
      tag: "Marketing",
      date: "Nov 6, 2025",
       description:"Capture the energy of Lowercase nights with high-quality photo and video—documenting the crowd, performers, and atmosphere for web and social.",
      location: "📍London + UK event cities (night work required)",
      route: "/apply/photographer-videographer",
    },
    {
      title: "Graphic Designer",
      tag: "Marketing",
      date: "Nov 6, 2025",
      description:"Design the visual language of Lowercase—creating bold flyers, socials, and campaign assets that define how the brand looks and feels.",
      location: "📍London + UK event cities (night work required)",
      route: "/apply/graphic-designer",
    },
    {
      title: "Video Editor",
      tag: "Marketing",
      description:"Edit high-impact nightlife content for Lowercase—turning event footage into reels, aftermovies, and campaign visuals that hit on social.",
      date: "Nov 6, 2025",
      location: "📍London + UK event cities (night work required)",
      route: "/apply/video-editor",
    },
    {
      title: "Artist & Talent Booker",
      tag: "Marketing",
      date: "Nov 6, 2025",
      description:"Curate the sound and talent behind Lowercase—booking DJs and performers, shaping lineups, and keeping the culture sharp.",
      location: "📍London + UK event cities (night work required)",
      route: "/apply/artist-talent-booker",
    },
    {
      title: "Partnerships & Sponsorship Manager",
      tag: "Marketing",
      description:"Develop strategic partnerships across venues, brands, and student networks to drive growth and sponsorship opportunities for Lowercase.",
      date: "Nov 6, 2025",
      location: "📍London + UK event cities (night work required)",
      route: "/apply/partnerships-sponsorship-manager",
    },
    {
      title: "Web & Digital Account Manager",
      tag: "Marketing",
      description:"Own the digital experience behind Lowercase—managing websites, ticket funnels, and content to keep everything converting smoothly.",
      date: "Nov 6, 2025",
      location: "📍London + UK event cities (night work required)",
      route: "/apply/web-digital-account-manager",
    },
  ];

  const filteredJobs =
    filter === "All"
      ? jobs
      : jobs.filter((job) => job.title === filter);

  return (
    <>
      <Navbartoplogo />

      <div className="career-page">
        <div className="career-header">
          <span className="open-badge">OPEN ROLES</span>
          <h1>Join our team</h1>
        </div>

        <div className="filter">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All</option>
            {jobs.map((job) => (
              <option key={job.title} value={job.title}>
                {job.title}
              </option>
            ))}
          </select>
        </div>

        {filteredJobs.map((job) => (
          <div className="job-card" key={job.title}>
            <div className="job-card-header">
              <div className="title-wrap">
                <h2>{job.title}</h2>
                <span className="tag-glow">{job.tag.toUpperCase()}</span>
              </div>
              <span className="date">{job.date}</span>
            </div>

            <p className="description">
              {job.description}
            </p>

            <div className="meta">
              <span>{job.location}</span>
            </div>

            <button className="apply-btn" onClick={() => navigate(job.route)}>
              Apply Now
            </button>
          </div>
        ))}
      </div>

      <Prefooter />
      <Footer />
    </>
  );
};

export default Careers;
