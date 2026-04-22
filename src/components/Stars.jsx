import { useEffect, useState } from "react";
import axios from "axios";
import { Row, Col } from "react-bootstrap";

function Stars() {
  const [stars, setStars] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [gender, setGender] = useState("All");

  useEffect(() => {
    axios
      .get("http://localhost:9999/stars")
      .then((res) => setStars(res.data))
      .catch((error) => console.log(error));
  }, []);

  const filtered = stars.filter((s) => {
    const matchName = s.FullName.toLowerCase().includes(keyword.toLowerCase());

    let matchGender = true;
    if (gender === "Male") matchGender = s.Male === true;
    else if (gender === "Female") matchGender = s.Male === false;

    return matchName && matchGender;
  });

  return (
    <div>
      <h2 className="mb-3">Stars List</h2>

      {/* SEARCH + FILTER */}
      <Row className="mb-3 align-items-center">
        <Col md={8}>
          <input
            type="text"
            className="form-control"
            placeholder="Search by full name..."
            onChange={(e) => setKeyword(e.target.value)}
          />
        </Col>

        <Col md={4}>
          <select
            className="form-select"
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </Col>
      </Row>

      {/* TABLE */}
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>Nationality</th>
            <th>Description</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.FullName}</td>
              <td>{s.Male ? "Male" : "Female"}</td>
              <td>{s.Dob}</td>
              <td>{s.Nationality}</td>
              <td>{s.Description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Stars;
