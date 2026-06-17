const SearchBar = ({ jobFilter, setJobFilter }) => {
    const handleChange = (e) => {
        console.log(e.target.name, e.target.value);

        setJobFilter((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <div className="container">
            <div className="row justify-content-center">

                <div className="col-xl-3 mt-3">
                    <select
                        name="title"
                        value={jobFilter.title}
                        onChange={handleChange}
                        className="w-100 py-2 px-3 border rounded"
                    >
                        <option value="">Job Role</option>
                        <option value="React Developer">React Developer</option>
                        <option value="Frontend Developer">Frontend Developer</option>
                        <option value="Backend Developer">Backend Developer</option>
                        <option value="MERN Stack Developer">MERN Stack Developer</option>
                        <option value="React Native Developer">React Native Developer</option>
                    </select>
                </div>

                <div className="col-xl-3 mt-3">
                    <select
                        name="type"
                        value={jobFilter.type}
                        onChange={handleChange}
                        className="w-100 py-2 px-3 border rounded"
                    >
                        <option value="">Job Type</option>
                        <option value="Part Time">Part Time</option>
                        <option value="Full Time">Full Time</option>
                        <option value="Contract">Contract</option>
                    </select>
                </div>

                <div className="col-xl-3 mt-3">
                    <select
                        name="location"
                        value={jobFilter.location}
                        onChange={handleChange}
                        className="w-100 py-2 px-3 border rounded"
                    >
                        <option value="">Location</option>
                        <option value="Remote">Remote</option>
                        <option value="In-Office">In-Office</option>
                        <option value="Hybrid">Hybrid</option>
                    </select>
                </div>

                <div className="col-xl-3 mt-3">
                    <select
                        name="experience"
                        value={jobFilter.experience}
                        onChange={handleChange}
                        className="w-100 py-2 px-3 border rounded"
                    >
                        <option value="">Experience</option>
                        <option value="Fresher">Fresher</option>
                        <option value="Junior Level">Junior Level</option>
                        <option value="Mid Level">Mid Level</option>
                        <option value="Senior Level">Senior Level</option>
                    </select>
                </div>

            </div>
        </div>
    );
};

export default SearchBar;