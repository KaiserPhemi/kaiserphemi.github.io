import { Link } from "react-router-dom";
import Container from "../components/Container";
export default function NotFound() {
  return (
    <Container>
      <div className="not-found">
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>
          This page took
          <br />
          <em>a different route.</em>
        </h1>
        <Link className="button button-primary" to="/">
          Back home
        </Link>
      </div>
    </Container>
  );
}
