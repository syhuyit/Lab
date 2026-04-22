import { useEffect, useState } from "react";
import axios from "axios";
import { Row } from "react-bootstrap";

function Director() {
  const [director, setDirector] = useState([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:9999/directors")
      .then((res) => setDirector(res.data))
      .catch((error) => console.log(error));
  }, []);

  // filter theo FullName
  const filtered = director.filter((d) =>
    d.FullName.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <div>
      <Row>
        <h2>Directors List</h2>
      </Row>

      <Row>
        <input
          type="text"
          className="form-control"
          placeholder="Search by full name..."
          onChange={(e) => setKeyword(e.target.value)}
        />
      </Row>

      <table className="table table-bordered table-striped mt-3">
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
          {filtered.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.FullName}</td>
              <td>{d.Male ? "Male" : "Female"}</td>
              <td>{d.Dob}</td>
              <td>{d.Nationality}</td>
              <td>{d.Description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Director;
