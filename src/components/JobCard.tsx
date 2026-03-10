import { Link } from "react-router-dom";

export default function JobCard({job}:any){
    return(
         <div className="border rounded-lg p-6 shadow-sm hover:shadow-md transition">

      <h2 className="text-xl font-semibold mb-2">
        {job.title}
      </h2>

      <p className="text-gray-600">
        {job.company}
      </p>

      <p className="text-gray-500 mb-4">
        {job.location}
      </p>

      <Link
        to={`/job/${job._id}`}
        className="text-blue-600 hover:underline"
      >
        View Details
      </Link>

    </div>
    )
}