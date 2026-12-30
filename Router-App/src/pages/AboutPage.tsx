import AboutCTA from "../Components/AboutPage/AboutCTA";
import AboutHero from "../Components/AboutPage/AboutHero";
import AboutTestimonials from "../Components/AboutPage/AboutTestimonials";
import ImpactStats from "../Components/AboutPage/ImpactStats";
import MissionValues from "../Components/AboutPage/MissionValues";
import OurStory from "../Components/AboutPage/OurStory";
import OurTeam from "../Components/AboutPage/OurTeam";

export default function AboutPage(){

    return (
        <>
           <AboutHero/>
           <OurStory/>
           <MissionValues/>
           <OurTeam/>
           <ImpactStats/>
           <AboutTestimonials/>
           <AboutCTA/>
        </>
    )
}