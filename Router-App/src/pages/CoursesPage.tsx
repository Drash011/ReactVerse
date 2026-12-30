import CourseFilters from "../Components/CoursesPage/CourseFilters";
import CourseGrid from "../Components/CoursesPage/CourseGrid";
import CoursesCTA from "../Components/CoursesPage/CoursesCTA";
import CoursesFAQ from "../Components/CoursesPage/CoursesFAQ";
import CoursesHero from "../Components/CoursesPage/CoursesHero";
import Instructors from "../Components/CoursesPage/Instructors";
import LearningPaths from "../Components/CoursesPage/LearningPaths";

export default function CoursesPage(){

    return (
        <>
            <CoursesHero/>
            <CourseFilters/>
            <CourseGrid/>
            <LearningPaths/>
            <Instructors/>
            <CoursesFAQ/>
            <CoursesCTA/>
        </>
    )
}