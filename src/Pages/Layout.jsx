import { useState } from "react";
import Header from "./Components/Header";
import JobCard from "./Components/JobCard";
import Navbar from "./Components/Navbar";
import SearchBar from "./Components/SearchBar";
import JobsData from "./Components/JobDummyData";

const Layout = () => {

  const [jobFilter, setJobFilter] = useState({
    title: "",
    location: "",
    experience: "",
    type: "",
  });

  const filteredJobs = JobsData.filter((job) => {
    return (
      (jobFilter.title === "" || job.title === jobFilter.title) &&
      (jobFilter.location === "" || job.location === jobFilter.location) &&
      (jobFilter.experience === "" ||
        job.experience === jobFilter.experience) &&
      (jobFilter.type === "" || job.type === jobFilter.type)
    );
  });

  return (
    <>
      <div className="container">
        <Navbar />
        <Header />

        <SearchBar
          jobFilter={jobFilter}
          setJobFilter={setJobFilter}
        />

        <div className="container mt-5">
          <div className="row">
            {filteredJobs.map((job) => (
              <div className="mb-4" key={job.id}>
                <JobCard {...job} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
};

export default Layout;