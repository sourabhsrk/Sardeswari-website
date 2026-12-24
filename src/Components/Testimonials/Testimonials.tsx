import TestimonialsCarousel from "./TestimonialsCarousel";
import "./TestimonialsStyles.css";
import reviewList from "../../../public/cms/UserReview.model.json";

export default function Testimonials() {
  return (
    <div className="tsection">
      <div className="tcontainer">
        <h2 className="theading">Testimonials</h2>
        <div className="tslider-container">
          <TestimonialsCarousel reviews={Object.entries(reviewList)} />
        </div>
      </div>
    </div>
  );
}
