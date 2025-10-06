import Card from "./Card";
import { cardData } from "./data";

export default function Home() {
  return (
    <section id="home">
      <div className="container">
        <div className="home-header">
          <span>Join Us</span>
          <h1>
            Best Learning
            <br />
            Opportunities
          </h1>
          <p>
            We know how large objects will act, but things on
            <br />
            small scale just do not act that way
          </p>
          <a href="#" className="btn btn-red">
            Get Quote Now
          </a>
          <a href="#" className="btn btn-transparent">
            Learn More
          </a>
        </div>

        <div className="home-cards">
          {cardData.map((card) => {
            const { id,title, bgColor, color, description, img } = card;

            return (
                <Card key={id} title={title} color={color} bgColor={bgColor} description={description} img={img}/>
            );
          })}
        </div>
      </div>
    </section>
  );
}
