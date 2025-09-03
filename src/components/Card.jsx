//import react from 'react'

function Card(props) {
  return (
    <div className="Card-container">
      <img src={props.img} className="card-Img"/>
      <a href="https://flex.com/"><h5>{props.name}</h5></a>
      <p>{props.phone}</p>
      <p>{props.email}</p>
      
    </div>
  );
}

export default Card;
