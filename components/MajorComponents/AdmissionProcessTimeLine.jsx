const AdmissionProcessTimeLine = ({object}) => {
   
      

  return (
    <div className="road-map-main">
      {object.map((item, index) => (
        <div key={index} className="road-map-wrapper">
          <div className="road-map-circle">
            <span className="road-map-circle-text flex items-center justify-center ">
             Step {index+1}
            </span>
          </div>
          <div className="road-map-card">
            <h4 className="card-head">{item.title}</h4>
            <p className="card-text">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdmissionProcessTimeLine;
