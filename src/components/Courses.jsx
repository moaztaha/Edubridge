import SectionHeader from "./SectionHeader";
import { coursesData } from "./data";
import Course from "./course";




export default function Courses() {
  return (
    <section id="Courses">
        <div className="container">
          <SectionHeader  title={"Make Online Education acessible"} description={"Education is the most powerful tool to unlock potential, ignite curiosity and shape brighter future. At our platform, we believein making learning accessible, engaging and transformative, empowering student to achieve there dream and build the skills they need for sucess in an ever-changing world."}/>

          <div className="courses-container">
              {coursesData.map((course => {
                  const {id,img,department,description,title,rating,price,sales,discount,duration,lessons} = course
                  return <Course key={id} img={img} department={department} title={title} rating={rating}  description={description} sales={sales} price={price} discount={discount} duration={duration} lessons={lessons}/>
              }))}
          </div>
        </div>

    </section>
  )
}
