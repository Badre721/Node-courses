import React, { useEffect, useState } from 'react'
import GenreList from '../Components/GenreList'
import GlobalApi from '../Services/GlobalApi'
import Banner from '../Components/Banner'
import TrendingGames from '../Components/TrendingGames'
import GamesByGenresId from '../Components/GamesByGenresId'

function Home() {
  const[allGamesList,setAllGamesList]=useState();
  const [gamesListByGenres,setGamesListByGenres]=useState([])
  const [selectedGenresName,setSlectedGenresName]=useState('Action')
  useEffect(()=>{
    getAllGamesList();
    getGamesListByGenresId(4);
  },[])

  const getAllGamesList=()=>{
    GlobalApi.getAllGames.then((resp)=>{
      console.log(resp.data.results)
      setAllGamesList(resp.data.results)
      
       
    })
  }
  const getGamesListByGenresId=(id)=>{
    console.log("GENREID",id)
    GlobalApi.getGameListByGenresId(id).then((resp)=>{
      console.log("Game List By Genres Id",resp.data.results)
      setGamesListByGenres(resp.data.results)
    })
  }
  return (
    <div className='grid grid-cols-4 px-8'>
      <div className='h-full hidden md:block'>
        <GenreList genresId={(genresId)=>getGamesListByGenresId(genresId)}
        selectedGenresName={(name)=>setSlectedGenresName(name)}  />
      </div>
      <div className='col-span-4 md:col-span-3'>
       {allGamesList?.length>0&& gamesListByGenres.length>0?
       <div>
       <Banner gameBanner={allGamesList[0]}/>
       <TrendingGames gameList={allGamesList}/>
       <GamesByGenresId gameList={gamesListByGenres} selectedGenersName={selectedGenresName}/>
       </div>
       :null} 
      </div>
    </div>
  )
}

export default Home
