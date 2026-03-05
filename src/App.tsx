import StudentCard from "./components/StudentCard";

function App() {
  return (
    <div className="container mt-5">

      <div id="carouselExampleControls" className="carousel slide">

        <div className="carousel-inner">

          <div className="carousel-item active text-center">
            <StudentCard name="Naseem" major="CAP" />
          </div>

          <div className="carousel-item text-center">
            <StudentCard name="Birawi" major="CAP" />
          </div>

          <div className="carousel-item text-center">
            <StudentCard name="Amjad" major="cys" />
          </div>

        </div>

     
        <button 
  className="carousel-control-prev" 
  type="button" 
  data-bs-target="#carouselExampleControls" 
  data-bs-slide="prev"
>
  <span className="carousel-control-prev-icon bg-dark rounded-circle" aria-hidden="true"></span>
</button>

<button 
  className="carousel-control-next" 
  type="button" 
  data-bs-target="#carouselExampleControls" 
  data-bs-slide="next"
>
  <span className="carousel-control-next-icon bg-dark rounded-circle" aria-hidden="true"></span>
</button>
      </div>

    </div>
  );
}

export default App;