
import Review from "./Review";
import SectionHeader from "./SectionHeader";
import { reviewData } from "./data";

export default function Reviews() {
  return (
    <section id='reviews'>
        <div className='container'>
          <SectionHeader title={"Each and every client is important"} description={"Discoverd what our student are saying in the reviews section!Real feedback from learners who have experiance and benefited from our course"}/>

          <div className="ratings">
            { reviewData.map((rating => {
              const {id,stars,img,description,name,job} = rating
              
              return <Review key={id} stars={stars} img={img} description={description} name={name} job={job}/>
            }))}
          </div>
        </div>

    </section>
  )
}
