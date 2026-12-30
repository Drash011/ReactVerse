import FeaturedCourses from "../Components/HomePage/FeaturedCourses";
import Hero from "../Components/HomePage/Hero";
import Services from "../Components/HomePage/Services";
import Testimonials from "../Components/HomePage/Testimonials";
import TrustedBy from "../Components/HomePage/TrustedBy";
import WhyChooseUs from "../Components/HomePage/WhyChooseUs";
import CTA from "./CTA";

export default function HomePage(){

    return (
        <>
            <Hero/>
            <TrustedBy/>
            <Services/>
            <FeaturedCourses/>
            <WhyChooseUs/>
            <Testimonials/>
            <CTA/>
        </>
    )
}