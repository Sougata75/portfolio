import AuthDialog from "@/components/auth/AuthDialog";
import BeyondTheCode from "@/components/main/BeyondTheCode";
import Contact from "@/components/main/Contact";
import Education from "@/components/main/Education";
import Expertise from "@/components/main/Expertise";
import Home from "@/components/main/Home";
import Info from "@/components/main/Info";
import Projects from "@/components/main/Projects";
import PreviewDialog from "@/components/subComponents/PreviewDialog";
import Footer from "@/layouts/Footer";

function page() {
  return (
    <div className="relative w-full h-full overflow-y-auto noBar scroll-smooth">
      <Home />
      <Info />
      <Education/>
      <Expertise/>
      <Projects/>
      <BeyondTheCode/>
      <Contact/>
      <Footer/>

      <AuthDialog/>
      <PreviewDialog/>
    </div>
  );
}

export default page;