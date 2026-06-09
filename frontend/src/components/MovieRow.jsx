function MovieRow({ movies }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        flexWrap: "wrap"
      }}
    >
      {movies.map((movie, index) => (
        <div
          key={index}
          style={{
            width: "200px",
            height: "120px",
            backgroundColor: "#444",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "8px"
          }}
        >
          {movie}
        </div>
      ))}
    </div>
  );
}

export default MovieRow;