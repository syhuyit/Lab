import { useState, useEffect } from "react";
import { Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:9999/Product")
      .then((res) => setProducts(res.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div style={{ backgroundColor: "#F9B2D7" }}>
      <Row className="p-3">
        <h3>Điện thoại</h3>
        <h6>{products.length} sản phẩm</h6>
      </Row>
      <Row className="justify-content-center text-center g-3 mb-2">
        {products?.map((p) => (
          <Col md={3} key={p.id} style={{ padding: "10px" }}>
            <Link to={`/home/${p.id}`} style={{ textDecoration: "none" }}>
              <img
                src={p.Images}
                alt={p.Name}
                className="img-fluid w-100"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <h4 style={{ color: "black" }}>{p.Name}</h4>
              <h5 style={{ color: "black" }}>{p.Price}</h5>
              <Button className="primary">Chi tiết</Button>
            </Link>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Products;
