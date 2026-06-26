import { useEffect, useState } from 'react';
import axios from 'axios';

function App () {

  const [deck, setDeck] = useState(null);
  const [cardCount, setCardCount] = useState(0);
  const [currentCard, setCurrentCard] = useState(null);

  useEffect(() => {
    async function getDeck() {
        const response = await axios.get('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1');
        console.log(response.data)
        setDeck(response.data);
        setCardCount(response.data.remaining);
      }
        getDeck();
      }, 
      []);

      async function draw() {
        const response = await axios.get(`https://deckofcardsapi.com/api/deck/${deck.deck_id}/draw/?count=1`)
        setCurrentCard(response.data.cards[0]);
        setCardCount(response.data.remaining); 
      }

      async function shuffle() {
       const response = await axios.get(`https://deckofcardsapi.com/api/deck/${deck.deck_id}/shuffle/`)
       setCardCount(response.data.remaining);
       setCurrentCard(null); //will clear the card shown
      }


// // {
//     "success": true,
//     "deck_id": "3p40paa87x90",
//     "shuffled": true,
//     "remaining": 52
// }

  return (
    <>
      <button onClick={draw} disabled={cardCount === 0}> Draw a card!
      </button>
      <button onClick={shuffle}>
        Shuffle Entire Deck!
      </button>
      <p>Cards remaining: {cardCount}</p>

      {currentCard && <img src={currentCard.image}/>}
    </>
    )}

export default App 