import { useState } from "react";
import { Route, Routes } from "react-router";
import Navigation from "./components/fixedComponents/Navigation";
import Footer from "./components/fixedComponents/Footer";
import Home from "./components/fixedComponents/Home";
import TvShows from "./components/TvShows";
import RecentlyAdded from "./components/RecentlyAdded";
import MyList from "./components/MyList";
import Movies from "./components/Movies";
import MovieDetailsPage from "./components/MovieDetailsPage";
import NotFound from "./components/NotFound";

import "./App.css";

function App() {

    const [query, setQuery] = useState('');


    return (
        <>
            <Navigation query={query} changeQuery={(value) => setQuery(value)} />
            <Routes>
                <Route path="/" element={<Home query={query} />} />
                <Route path="/movies" element={<Movies />} />
                <Route path="/list" element={<MyList />} />
                <Route path="/recently" element={<RecentlyAdded />} />
                <Route path="/shows" element={<TvShows query={query}/>} />
                <Route path="/details/:imdbID" element={<MovieDetailsPage/>}/>
                <Route path="*" element={<NotFound />} /> 
            </Routes>
            <Footer />
        </>
    );

}

export default App;