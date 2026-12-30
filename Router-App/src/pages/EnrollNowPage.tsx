import EnrollCheckout from "../Components/EnrollNowPage/EnrollCheckout";
import EnrollCourseSelect from "../Components/EnrollNowPage/EnrollCourseSelect";
import EnrollHero from "../Components/EnrollNowPage/EnrollHero";

export default function EnrollNowPage() {
  return (
    <>
        <EnrollHero/>
        <EnrollCourseSelect/>
        <EnrollCheckout/>
    </>
  );
}