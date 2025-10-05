
export default function Review({stars,img,description,name,job}) {
  return (
    <div className="rating">
        <p className="stars">{stars}</p>
        <p>{description}</p>

        <div className="person-rating">
            <img src={img} alt=""/>

            <div className="person-info">
                <span className="text-primary">{name}</span>
                <h3 className="job">{job}</h3>
            </div>
        </div>
    </div>
  )
}
