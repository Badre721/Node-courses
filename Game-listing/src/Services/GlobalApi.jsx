import axios from "axios"

const Key="18d8dc115d954615a6fe8522598e8a97"
const axiosCreate=axios.create({
    baseURL:'https://api.rawg.io/api'
})
const getGenreList=axiosCreate.get('/genres?key='+Key);
const getAllGames=axiosCreate.get('/games?key='+Key);
const getGameListByGenresId=(id)=> axiosCreate.get('/games?key='+Key+'&genres='+id)
export default{
    getGenreList,
    getAllGames,
    getGameListByGenresId
}