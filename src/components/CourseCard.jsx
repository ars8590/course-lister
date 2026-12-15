import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import './CourseCard.css';
function CourseCard({ course }) {
  return (
    <Card className="h-100">
        <Card.Img
  variant="top"
  src={course.image}
  alt={course.title}
  className="course-img"
/>
      <Card.Body>
        <Card.Title>{course.title}</Card.Title>
        <h5>
          Price: {course.price}<br />
          Category: {course.category}
        </h5>
        <Button variant="primary">Enroll</Button>
      </Card.Body>
    </Card>
  );
}

export default CourseCard;