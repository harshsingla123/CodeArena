import { Link } from "react-router";
import Navbar from "../components/Navbar";

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-base-200 flex flex-col">
      <Navbar />
      <main className="flex-1 grid place-items-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Page not found</h1>
          <p className="text-base-content/60 mt-2 mb-5">
            This link is wrong, or the page no longer exists.
          </p>
          <Link to="/" className="btn btn-primary btn-sm">
            Go to home page
          </Link>
        </div>
      </main>
    </div>
  );
}

export default NotFoundPage;
