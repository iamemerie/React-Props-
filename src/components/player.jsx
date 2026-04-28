import Card from 'react-bootstrap/Card';

const Player = ({ name, team, nationality, jerseyNumber, age, image }) => {
  return (
    <Card className="border-2 border-gray-500 shadow-md m-4" style={{ width: '22rem', height: '25rem' }}>
      <Card.Img variant="top" src={image} className='w-full h-100' />
      <Card.Body>
        <Card.Title>{name}</Card.Title> {/* Display player details in a structured format */}
        <Card.Text>
          Team: {team} <br /> {/* Display players teams */}
          Nationality: {nationality} <br /> {/* Display players nationalities */}
          Jersey: {jerseyNumber} <br /> {/* Display players jersey numbers */}
          Age: {age} {/* Display players ages */}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

Player.defaultProps = {
  name: "Unknown",
  team: "Unknown",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/150"
};

export default Player;