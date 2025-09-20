import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {

  const {id} = useParams() // Movie ID from route

  const navigate = useNavigate()

  //Stores video details fetched from TMDB API
  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  })

  //Sets up headers for TMDB API calls with a Bearer token
  const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlOGJmNTVhMjhjM2RkZTY2MmQ1NjI3YjkyNDQxZGQxZCIsIm5iZiI6MTc1NzUyNTA4OS4wOTYsInN1YiI6IjY4YzFiNDYxNDIzMmZiZmNkNzRlNmJmOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.s4CnNYv-MphPx3ovMIPDHh2DBxt044696QPvHJb_Lyg'
      }
  };

  useEffect(() => {
    if (!id) return;

    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0] || {}))
      .catch(err => console.error(err));
  }, [id]) //run only when `id` changes

  
  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="Go back" onClick={() => {navigate(-1)}}/>
      <iframe width="90%" height="90%" src={`https://www.youtube.com/embed/${apiData.key}`} title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player

// The Player page is a mini YouTube trailer player for movies:
//Gets movie id from the URL.
//Fetches trailer details from TMDB API.
//Embeds the trailer in an <iframe>.
//Shows extra info (name, date, type).
//Lets you go back with a back arrow.