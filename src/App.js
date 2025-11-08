import './App.css';
import { CardExample } from './card';
import DetailsPage from './singham1';

function App() {
  return (
    <div className="App">
      <div className="Cards">
        <CardExample
          imageSrc="singham.jpeg"
          title="Card Title 1"
          text="Some quick example text to build on the card title and make up the bulk of the card's content."
          buttonHref="DetailsPage"
          buttonText="Go somewhere"
        />
        <CardExample
          imageSrc="https://via.placeholder.com/150/33FF57/FFFFFF?text=Card+2"
          title="Card Title 2"
          text="Another example of card text for a different card, showcasing various content possibilities."
          buttonHref="DetailsPage"
          buttonText="Learn More"
        />
        <CardExample
          imageSrc="https://via.placeholder.com/150/3357FF/FFFFFF?text=Card+3"
          title="Card Title 3"
          text="This card provides information on a specific topic, with a call to action button below."
          buttonHref="DetailsPage"
          buttonText="View Details"
        />
        <CardExample
          imageSrc="https://via.placeholder.com/150/FF33CC/FFFFFF?text=Card+4"
          title="Card Title 4"
          text="A short and concise description for this card, leading to further information."
          buttonHref="DetailsPage"
          buttonText="Explore"
        />
        <CardExample
          imageSrc="https://via.placeholder.com/150/CCFF33/FFFFFF?text=Card+5"
          title="Card Title 5"
          text="Final card example with unique content and a distinct call to action."
          buttonHref="DetailsPage"
          buttonText="Get Started"
        />
      </div>
    </div>
  );
}

export default App;