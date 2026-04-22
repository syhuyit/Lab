import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function MenuLab() {
  return (
    <div className="text-center mt-5">
      <h2>Dashboard</h2>
      <div className="d-flex justify-content-center gap-3">
        <Link className="me-2" to="/director">
          <Button variant="success" style={{ width: 120 }}>
            Director
          </Button>
        </Link>
        <Link className="me-2" to="/producers">
          <Button variant="primary" style={{ width: 120 }}>
            Producers
          </Button>
        </Link>
        <Link className="me-2" to="/stars">
          <Button variant="danger" style={{ width: 120 }}>
            Stars
          </Button>
        </Link>
        <Link className="me-2" to="/genres">
          <Button variant="warning" style={{ width: 120 }}>
            Genres
          </Button>
        </Link>
        <Link className="me-2" to="/movies">
          <Button variant="dark" style={{ width: 120 }}>
            Movies
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default MenuLab;
