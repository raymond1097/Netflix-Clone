//React hooks for state, lifecycle, and DOM references
import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'

//allows clicking on a card to navigate to a new route (/player/:id)
import { Link } from 'react-router-dom' 

const TitleCards = ({title, category}) => {

  const [apiData, setApiData] = useState([]) //stores movies fetched from the API
  const cardsRef = useRef() //reference to the card list (so we can control its scrolling)

  //Configures the fetch request to The Movie Database (TMDB) API
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlOGJmNTVhMjhjM2RkZTY2MmQ1NjI3YjkyNDQxZGQxZCIsIm5iZiI6MTc1NzUyNTA4OS4wOTYsInN1YiI6IjY4YzFiNDYxNDIzMmZiZmNkNzRlNmJmOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.s4CnNYv-MphPx3ovMIPDHh2DBxt044696QPvHJb_Lyg'
    }
  };

  //Handle Horizontal Scroll
  const handleWheel = (e) => {
    e.preventDefault();
    cardsRef.current.scrollLeft += e.deltaY;
  }

  //Runs once when the component mounts
  useEffect(() => {
    //Fetches movies from TMDB based on the given category (default = "now_playing")
    fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results)) //Updates apiData with the results
    .catch(err => console.error(err));

    //Adds the horizontal scroll effect (wheel event).
    const ref = cardsRef.current
    ref.addEventListener('wheel', handleWheel)

    //Cleans up the event listener when unmounted
    return () => {
      ref.removeEventListener('wheel', handleWheel)
    }
  }, [])

  return (
    <div className="title-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>

      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => (
          <Link to={`/player/${card.id}`} className="card" key={index}>
            <img
              src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
              alt={card.original_title}
            />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>

  )
}

export default TitleCards

//The TitleCards component:

//Fetches a list of movies/shows from TMDB API.
//Displays them as scrollable horizontal cards (like Netflix rows).
//Allows wheel scrolling horizontally.
//Clicking a card navigates to /player/:id (where your Player page shows details/stream).