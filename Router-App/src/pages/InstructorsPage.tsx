import BecomeInstructor from "../Components/InstructorsPage/BecomeInstructor";
import FeaturedInstructor from "../Components/InstructorsPage/FeaturedInstructor";
import InstructorFilters from "../Components/InstructorsPage/InstructorFilters";
import InstructorGrid from "../Components/InstructorsPage/InstructorGrid";
import InstructorsCTA from "../Components/InstructorsPage/InstructorsCTA";
import InstructorsHero from "../Components/InstructorsPage/InstructorsHero";
import InstructorTestimonials from "../Components/InstructorsPage/InstructorTestimonials";

export default function InstructorsPage() {
  return <>
    <InstructorsHero/>
    <InstructorFilters/>
    <InstructorGrid/>
    <FeaturedInstructor/>
    <BecomeInstructor/>
    <InstructorTestimonials/>
    <InstructorsCTA/>
  </>;
}
