import { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";

function Home() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:9999/Category")
      .then((res) => setCategories(res.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div style={{ backgroundColor: "#F9B2D7", height: "35VH" }}>
      <Row>
        {categories?.map((c) => (
          <Col className="mt-3" md={2} key={c.id}>
            <Link to={`/home/${c.id}`} style={{ textDecoration: "none" }}>
              <img
                src={c.Logo}
                alt={c.Category_Name}
                style={{ width: "90%", borderRadius: "50%" }}
              />
              <h6 className="mt-3" style={{ textAlign: "center" }}>
                {c.Category_Name}
              </h6>
            </Link>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Home;
