
import React from 'react';  // This must be first
import { useState,useEffect } from 'react';

import Websocket from './utils/websocket'

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import HomePage from '../src/Pages/Front/HomePage/HomePage';
import Course from './Pages/Front/Courses/Course';
import Community from './Pages/Front/Community/Community';


import "./App.css";




import CollegeLayout from './Component/Layouts/App/College';
import CollegeLogin from './Pages/App/College/Login/CollegeLogin';
import CollegeRegister from './Pages/App/College/Register/CollegeRegister';
import Dashboard from './Pages/App/College/Dashboard/Dashboard';
import DashboardB2B from './Pages/App/College/B2B/DashboardB2B';
import B2BFollowUp from './Pages/App/College/B2B/B2BFollowUp';

import Profile from './Pages/App/College/Profile/Profile';
import UploadCandidates from './Pages/App/College/UploadCandidates/UploadCandidates';
import UploadTemplates from './Pages/App/College/UploadTemplates/UploadTemplates';
import MyStudents from './Pages/App/College/MyStudents/MyStudents';
import AvailableJobs from './Pages/App/College/AvailableJobs/AvailableJobs';
import CandidateManagementPortal from './Pages/App/College/CandidateManagementPortal/CandidateManagementPortal';
import CandidateManagementPortal_old from './Pages/App/College/CandidateManagementPortal/CandidateManagementPortal_copy';
import AddCourse from './Pages/App/College/Course/AddCourse';
import ViewCourses from './Pages/App/College/Course/ViewCourse';
import EditCourse from './Pages/App/College/Course/EditCourse';
import Registrations from './Pages/App/College/Course/Registrations';
import AdmissionPost from './Pages/App/College/Course/AdmissionPost'; 
import AccessManagement from './Pages/App/College/Settings/AccessManagement';
import ClgCourse from './Pages/App/College/Settings/Course';
import ApprovalManagement from './Pages/App/College/ApprovalManagement/ApprovalManagement';
import Status from './Pages/App/College/Status/status';
import MyFollowup from './Pages/App/College/MyFollowupB2C/MyFollowupB2C';
import MyFollowupB2B from './Pages/App/College/MyFollowupB2B/MyFollowupB2B';
import AddLeads from './Pages/App/College/Course/AddLeads';
import TypeB2b from './Pages/App/College/Settings/TypeOfB2B/TypeB2b';
import TypeCategory from './Pages/App/College/Settings/TypeOfCategory/TypeCategory';

import Batch from './Component/Layouts/App/College/ProjectManagement/Student';
import RegistrationCards from './Component/Layouts/App/College/RegistrationCards/RegistrationCards';
import AttendanceManagement from './Component/Layouts/App/College/ProjectManagement/AttendanceManagement';
import Whatapp from './Pages/App/College/Whatapp/Whatapp';
import WhatappTemplate from './Pages/App/College/Whatapp/WhatappTemplate';
import B2BSales from './Pages/App/College/B2B/B2BSales';
import StatusB2C from './Pages/App/College/Status/statusB2C'
import PrivacyPolicy from './Pages/App/College/Register/privacyPolicy';
import TermsOfService from './Pages/App/College/Register/termsOfService';
import Attendance from './Pages/App/College/Attendance/Attendance';
import CalenderFolowupB2C from './Pages/App/College/Course/CalenderFolowupB2C';
import Source from './Pages/App/College/Settings/Source/Source';
import MisReport from './Pages/App/College/MisReport/MisReport';
import DripMarketing from './Pages/App/College/DripMarketing/Dripmarketing'
import ReEnquire from './Pages/App/College/Course/ReEnquire';
import TrainerManagement from './Pages/App/College/Settings/TrainerManagement/TrainerManagement';
// Trainer module
import TrainerLayout from './Component/Layouts/App/Trainer'
import TrainerLogin from './Pages/App/Trainer/TrainerLogin/TrainerLogin'
import TrainerHeader from './Component/Layouts/App/Trainer/TrainerHeader/TrainerHeader'
import TrainerProfile from './Pages/App/Trainer/TrainerProfile/TrainerProfile';
import MyCourses from './Pages/App/Trainer/CourseManagement/MyCourses';
import AddCourseContent from './Pages/App/Trainer/CourseManagement/AddCourseContent';
import StudyMaterial from './Pages/App/Trainer/CourseManagement/StudyMaterial';
import ViewTrainerCourses from  './Pages/App/Trainer/CourseManagement/ViewCourses';
import TrainerDashboard from './Pages/App/Trainer/Dashboard/Dashboard';
import BatchMangement from './Pages/App/Trainer/BatchManagement/BatchMangement';
import TimeTable from './Pages/App/Trainer/TimeTable/Timetable';
import Students from './Pages/App/Trainer/Students/Students';
import DailyDiary from './Pages/App/Trainer/DailyDiary/DailyDiary';
import Center from './Pages/App/Trainer/Center/Center';
import Assignment from './Pages/App/Trainer/Assignment/Assignment';
import CreateAssignment from './Pages/App/Trainer/Assignment/CreateAssignment';
const Layout = () => {
  const location = useLocation();
  useEffect(() => {
    const getCookie = (name) => {
      const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
      return match ? match[2] : null;
    };
  
    const getFbclid = () => {
      const params = new URLSearchParams(window.location.search);
      return params.get('fbclid');
    };
  
    const fbp = getCookie('_fbp');
    const fbcCookie = getCookie('_fbc');
    const fbclid = getFbclid();
  
    const fbcGenerated = fbclid ? `fb.1.${Date.now()}.${fbclid}` : null;
  
    if (fbp && !sessionStorage.getItem('_fbp')) {
      sessionStorage.setItem('_fbp', fbp);
    }
  
    if ((fbcCookie || fbcGenerated) && !sessionStorage.getItem('_fbc')) {
      sessionStorage.setItem('_fbc', fbcCookie || fbcGenerated);
    }
  }, []);

  

  return (
    <>
      {/* <FrontHeader /> */}
      <Routes>

        <Route exact path="/" element={<HomePage />} />
        <Route exact path="/courses" element={<Course />} />
        <Route exact path="/community" element={<Community />} />
       
        {/*  college views  */}

        <Route path="/institute/login" element={<CollegeLogin />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/institute/register" element={<CollegeRegister />} />
        {/* CollegeLayout will wrap only protected pages */}
        <Route path="/institute" element={<CollegeLayout  />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="dashboardb2b" element={<DashboardB2B />} />
          <Route path="b2bfollowup" element={<B2BFollowUp />} />
          <Route path="myprofile" element={<Profile/>}/>
          <Route path="uploadCandidates" element={<UploadCandidates/>}/>
          <Route path="uploadTemplates" element={<UploadTemplates/>}/>
          <Route path="myStudents" element={<MyStudents/>}/>
          <Route path="availablejobs" element={<AvailableJobs/>}/>
          <Route path="candidatemanagment" element={<CandidateManagementPortal/>}/>
          <Route path='addcourse' element={<AddCourse/>}/>
          <Route path='viewcourse' element={<ViewCourses/>}/>
          <Route path='registration' element={<Registrations/>}/>
          <Route path='admissionpost' element={<AdmissionPost/>}/>
          {/* <Route path='editcourse' element={<EditCourse/>}/> */}
          <Route path="institute/courses/edit/:id" element={<EditCourse />} />
          <Route path="courses/edit/:id" element={<EditCourse />} />
          <Route path='accessManagement' element={<AccessManagement/>}/>
          <Route path='projectmanagment' element={<CandidateManagementPortal/>}/>
          <Route path='candidatemanagment_old' element={<CandidateManagementPortal_old/>}/>
          <Route path='approvalManagement' element={<ApprovalManagement/>}/>
          <Route path='statusdesign' element={<Status/>}/>
          <Route path = 'myfollowup' element={<MyFollowup/>}/>
          <Route path = 'myfollowupb2b' element={<MyFollowupB2B/>}/>
          <Route path='registrationcards' element={<RegistrationCards/>}/>
          {/* <Route path = 'addleads' element={<AddLeads/>}/> */}
          <Route path="/institute/viewcourse/:courseId/candidate/addleads" element={<AddLeads />} />
          <Route path='batch' element={<Batch/>}/>
          <Route path='attendance' element={<Attendance/>}/>
          <Route path='whatapp' element={<Whatapp/>}/>
          <Route path='whatappTemplate' element={<WhatappTemplate/>}/>
          <Route path='sales' element={<B2BSales/>}/>
          <Route path='statusdesignb2c' element={<StatusB2C/>}/>
          <Route path='typeOfB2b' element={<TypeB2b/>}/>
          <Route path='typeOfCategory' element={<TypeCategory/>}/>
          <Route path='calenderb2c' element={<CalenderFolowupB2C/>}/>
          <Route path='source' element={<Source/>}/>
          <Route path='misreport/:batchId' element={<MisReport/>}/>
          <Route path='dripmarketing' element={<DripMarketing/>}/>
          <Route path='re-enquire' element={<ReEnquire/>}/>
          <Route path='trainerManagement' element={<TrainerManagement/>}/>
        </Route>

        {/* company  */}

      

        {/* Training Module  */}
        <Route path='/trainer/login' element={<TrainerLogin />}/>
        <Route path="/trainer" element={<TrainerLayout />}>
        <Route path='dashboard' element={<TrainerDashboard/>}/>
        <Route path='profile' element={<TrainerProfile/>}/>
        <Route path='mycourses' element={<MyCourses/>}/>
        <Route path='viewcourses' element={<ViewTrainerCourses/>}/>
        {/* <Route path='addcoursecontent' element={<AddCourseContent/>}/> */}
        <Route path='addcoursecontent' element={<TimeTable/>}/>
        <Route path='studymaterial' element={<StudyMaterial/>}/>
        <Route path='batchmanagement' element={<BatchMangement/>}/>
        {/* <Route path='timetable' element={<TimeTable/>}/> */}
        <Route path='students' element={<Students/>}/>
        <Route path='dailydiary' element={<DailyDiary/>}/>
        <Route path='center' element={<Center/>}/>
        <Route path='assignment' element={<Assignment/>}/>
        <Route path='createassignment' element={<CreateAssignment/>}/>
        </Route>



      </Routes>
      


    </>
  );
};



const App = () => {
  return (
    <Router>
      
      <Layout />
      
      
    </Router>
  );
};

export default App;