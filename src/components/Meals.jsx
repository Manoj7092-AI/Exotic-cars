import React, { useState, useEffect } from 'react'
import axios from 'axios';


const Meals = () => {
    var [themeals, setMeals] = useState([]);

    var getdata = async () => {
        var res = await axios.get("https://api.themoviedb.org/3/movie/popular?api_key=c413d2a531179b85c63ec775f0e2d772");
        console.log(res.data.results);
        setMeals(res.data.results);
    };
    useEffect(() => {
        getdata();
    }, [])
    return (
        <div><h1>mealsApi</h1>
            {themeals.map(( movie) => {
                return (
                    <div>
                        <img className='images' src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt="" srcset="" />
                        <p>{movie.original_title}</p>
                       
                    </div>
                )
            })}
        </div>
    )
}

export default Meals