import { useEffect, useState } from "react";
import axios from "axios";
import { Row } from "react-bootstrap";

function Genres() {
  const [genres, setGenres] = useState([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:9999/genres")
      .then((res) => setGenres(res.data))
      .catch((error) => console.log(error));
  }, []);

  const filtered = genres.filter((p) =>
    p.Title.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <div>
      <Row>
        <h2>Genres List</h2>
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
            <th>Title</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((g) => (
            <tr key={g.id}>
              <td>{g.id}</td>
              <td>{g.Title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Genres;
