import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

function Project() {
  const projects = [
    {
      title: "CryptoBank",
      image: "https://cdn.pixabay.com/photo/2015/09/15/15/53/bank-notes-941246_1280.jpg",
      background: "#e75411",
      link: "https://ajith731.github.io/crypto-Bank/"
    },
    { title: "Food Delivery Website",image:'https://cdn.pixabay.com/photo/2018/12/10/08/50/cake-3866432_1280.jpg', background: "#e75411", link: "https://ajith731.github.io/cake-website/" },
    { title: "Calculator App",image:'https://cdn.pixabay.com/photo/2015/06/24/16/00/calculator-820330_1280.jpg', background: "#e75411", link: "https://ajith731.github.io/calculator_2/" },
    { title: "Portfolio Website",image:'https://cdn.pixabay.com/photo/2018/03/03/20/02/laptop-3196481_1280.jpg', background: "#e75411", link: "https://ajith731.github.io/calculator_2/" },
    { title: "CarWorld",image:'https://cdn.pixabay.com/photo/2016/03/11/02/08/speedometer-1249610_1280.jpg', background: "#e75411", link: "https://ajith731.github.io/calculator_2/" },
    { title: "ContactApp",image:'https://cdn.pixabay.com/photo/2018/09/11/21/13/iphone-3670655_1280.png', background: "#e75411", link: "https://ajith731.github.io/calculator_2/" }
  ];

  return (
    <Container style={{ paddingTop: "100px" }}>
      <Row>
        {projects.map((project, index) => (
          <Col key={index} xs={12} sm={6} md={4} className="mb-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card
                style={{
                  width: "100%",
                  backgroundColor: project.background,
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  overflow: "hidden",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
                }}
              >
                {/* Show image if available */}
                {project.image && (
                  <Card.Img
                    variant="top"
                    src={project.image}
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                )}

                <Card.Body className="text-center">
                  <Card.Title>{project.title}</Card.Title>
                  <Button variant="light" href={project.link} target="_blank">
                    Live Link
                  </Button>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Project;
