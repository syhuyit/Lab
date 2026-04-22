import { useEffect, useState } from "react";
import axios from "axios";
import { Row } from "react-bootstrap";

function Producers() {
  const [producers, setProducers] = useState([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:9999/producers")
      .then((res) => setProducers(res.data))
      .catch((error) => console.log(error));
  }, []);

  const filtered = producers.filter((p) =>
    p.Name.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <div>
      <Row>
        <h2>Producers List</h2>
      </Row>

      <Row>
        <input
          type="text"
          className="form-control"
          placeholder="Search by name..."
          onChange={(e) => setKeyword(e.target.value)}
        />
      </Row>

      <table className="table table-bordered table-striped mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.Name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Producers;
