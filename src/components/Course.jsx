
import { FaStar } from "react-icons/fa";
import { FaBookOpen } from "react-icons/fa";
import { IoTimeOutline } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa";




export default function Course({id,img,department,title,description,rating,sales,price,duration,discount,lessons}) {
  return (
    <div className="course" >
        <p className="sale">Sale</p>
        <img src={img} alt="title"/>
        <div className="content">

          <div className="heading">
            <p className="text-primary">{department}</p>
            <p className="rating" > <FaStar />  {rating} </p>
          </div>

          <h2 className="title">{title}</h2>
          <p className="description">{description}</p>
          <p className="sales">{sales} sales</p>

          <div className="price">
            <p className="discount">{discount}</p>
            <p className="count">{price}</p>
          </div>

          <div className="information">
            <p className="duration"><IoTimeOutline /> {duration}</p>
            <p className="lessons"><FaBookOpen /> {lessons}</p>

          </div>
        </div>

        <a href="#" className="btn-course">
          Learn More <FaArrowRight />
        </a>
    </div>
  )
}
