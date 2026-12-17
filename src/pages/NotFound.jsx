import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section>
      <h1>404 - Page not found</h1>
      <p className="message">The page you are looking for does not exist.</p>
      <Link className="btn" to="/">Go back home</Link>
    </section>
  );
}
