import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import MovieRow from "./components/MovieRow";
import movies from "./data/movies";

function App() {
  return (
    <div style={{ backgroundColor: "#141414", minHeight: "100vh" }}>
      <Navbar />
      <Banner />

      <h2
        style={{
          color: "white",
          marginLeft: "20px"
        }}
      >
        Trending Now
      </h2>

      <MovieRow movies={movies} />
    </div>
  );
}

export default App;