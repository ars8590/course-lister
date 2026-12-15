import { Container, Row, Col } from "react-bootstrap";
import CourseCard from "../components/CourseCard.jsx";

function Home({ courses }) {
  return (
    <Container className="py-4">
      <h1 className="mb-4">Courses</h1>

      <Row xs={1} md={2} lg={3} className="g-4">
        {courses.map((course) => (
          <Col key={course.id}>
            <CourseCard course={course} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Home;