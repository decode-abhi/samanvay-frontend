import { useState, useEffect } from "react";
import { getAllJobs } from "../api/jobApi";
import JobCard from "../components/JobCard";

const JobPage = () => {
    const [jobs, setJobs] = useState([]);
    useEffect(()=>{
        const fetchJobs = async () => {
            const res = await getAllJobs();
            setJobs(res.data.jobs);
        }
        fetchJobs();
    },[]);

    return(
        <>
            <div className="p-10">
                <h1 className="text-3xl font-bold mb-6">
                    Avilable jobs
                </h1>
                {
                    jobs.map((job : any) => (
                        <div key={job._id} className="border p-5 rounded-lg mb-4 shadow-18">
                           <JobCard job={job}/>
                        </div>
                    ))
                }
            </div>
        </>
    )
}

export default JobPage;