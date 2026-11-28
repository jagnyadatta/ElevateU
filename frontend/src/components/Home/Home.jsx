import CounsellorSignup from "../auth/CounsellorSignup";
import CareerCounsellor from "../Career/CareerCounsellor";
import CounsellorProfile from "../Career/CounsellorProfile";
import MusicianProfileCard from "../Career/CounsellorProfile";
import BackgroundImage from "../shared/BackgroundImage";
import Footer from "../shared/Footer";
import AboutUs from "./AboutUs";
import AdminDashboard from "./AdminDashboard";
import Dashboard from "./StudentDashboard";
import FrontPagelayout from "./FrontPagelayout";

import Service from "./Service";


function Home() {
  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <FrontPagelayout/>
      <Service/>
      <AboutUs/>
      <Footer/>
      <BackgroundImage />
      {/* <CounsellorSignup /> */}
      {/* <CareerCounsellor /> */}
      {/* <CounsellorProfile /> */}
      {/* <Dashboard/> */}
    </div>
  );
}

export default Home;
