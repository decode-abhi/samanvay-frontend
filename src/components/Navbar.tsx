import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <>
            <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

                <h1 className="text-xl font-bold text-blue-600">
                    Samanvay
                </h1>
        <div className="flex gap-6">

        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>

        <Link to="/jobs" className="hover:text-blue-600">
          Jobs
        </Link>

        <Link to="/login" className="hover:text-blue-600">
          Login
        </Link>

      </div>

            </nav>
        </>
    )
}