const JobCard = (props) => {
    console.log(props);
  return (
    <div className="job-card d-flex justify-content-between border shadow px-3 py-3 bg-white rounded align-items-center mt-3">
      <div>
        <h4 className="fw-bold">
          {props.title} - {props.company}
        </h4>

        <div className="d-flex gap-3 my-2">
          <p className="m-0">{props.type}</p>
          <p className="m-0">{props.experience}</p>
          <p className="m-0">{props.location}</p>
        </div>

        <div className="d-flex gap-3">
          {props.skills?.map((skill) => (
            <p
              key={skill}
              className="m-0 border py-1 px-3 rounded fw-bold"
            >
              {skill}
            </p>
          ))}
        </div>
      </div>

      <div className="d-flex gap-3 align-items-center">
        <p className="m-0">
          Posted On: {props.postedOn}
        </p>

        <button className="btn bg-primary py-2 px-5 text-white">
          Apply
        </button>
      </div>
    </div>
  );
};

export default JobCard;