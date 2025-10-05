

export default function Card( { title, bgColor, color, description, img }) {
  return (
    <div className="card">
      <span
        className="icon"
        style={{ color: color, backgroundColor: bgColor }}
      >
        {img}
      </span>
      <h3>{title}</h3>
      <span className="line"></span>
      <p>{description}</p>
    </div>
  );
}

