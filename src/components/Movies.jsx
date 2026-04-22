import { useEffect, useState } from "react";
import axios from "axios";
import { Row, Col, Button } from "react-bootstrap";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [producers, setProducers] = useState([]);
  const [directors, setDirectors] = useState([]);

  const [keyword, setKeyword] = useState("");
  const [producer, setProducer] = useState("All");
  const [director, setDirector] = useState("All");
  const [sortAsc, setSortAsc] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // LOAD DATA
  useEffect(() => {
    axios
      .get("http://localhost:9999/movies")
      .then((res) => setMovies(res.data));

    axios
      .get("http://localhost:9999/producers")
      .then((res) => setProducers(res.data));

    axios
      .get("http://localhost:9999/directors")
      .then((res) => setDirectors(res.data));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [keyword, producer, director]);

  const filtered = movies
    .filter((m) => {
      const matchTitle = m.Title.toLowerCase().includes(keyword.toLowerCase());

      const matchProducer = producer === "All" || m.ProducerId == producer;

      const matchDirector = director === "All" || m.DirectorId == director;

      return matchTitle && matchProducer && matchDirector;
    })
    .sort((a, b) => {
      if (sortAsc) {
        return new Date(a.ReleaseDate) - new Date(b.ReleaseDate);
      } else {
        return new Date(b.ReleaseDate) - new Date(a.ReleaseDate);
      }
    });

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginated = filtered.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  return (
    <div>
      <h2 className="mb-3">Movies List</h2>

      <Row className="mb-3 align-items-center g-2">
        <Col md={3}>
          <input
            type="text"
            className="form-control"
            placeholder="Search title..."
            onChange={(e) => setKeyword(e.target.value)}
          />
        </Col>

        <Col md={3}>
          <select
            className="form-select"
            onChange={(e) => setProducer(e.target.value)}
          >
            <option value="All">All Producers</option>
            {producers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.Name}
              </option>
            ))}
          </select>
        </Col>

        <Col md={3}>
          <select
            className="form-select"
            onChange={(e) => setDirector(e.target.value)}
          >
            <option value="All">All Directors</option>
            {directors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.FullName}
              </option>
            ))}
          </select>
        </Col>

        <Col md={3}>
          <Button onClick={() => setSortAsc(!sortAsc)}>
            Sort Date ({sortAsc ? "asc" : "desc"})
          </Button>
        </Col>
      </Row>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Release</th>
            <th>Language</th>
            <th>Producer</th>
            <th>Director</th>
          </tr>
        </thead>

        <tbody>
          {paginated.map((m) => {
            const p = producers.find((p) => p.id == m.ProducerId);
            const d = directors.find((d) => d.id == m.DirectorId);

            return (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td>{m.Title}</td>
                <td>{m.ReleaseDate}</td>
                <td>{m.Language}</td>
                <td>{p?.Name}</td>
                <td>{d?.FullName}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="d-flex justify-content-center mt-3 gap-2">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`btn ${
              currentPage === i + 1 ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Movies;
