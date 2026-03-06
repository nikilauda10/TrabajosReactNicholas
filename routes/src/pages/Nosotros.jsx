function Nosotros(){
return(
<>

      <div className="container mt-5">
        
       
        <div className="text-center mb-4">
          <h1>Sobre Nosotros</h1>
          <p className="lead">Conoce más sobre la agencia Fiveware</p>
        </div>

        
        <div className="row justify-content-center">
          
          <div className="col-12 col-md-8 col-lg-6">
            
            <div id="carouselExampleInterval" className="carousel slide shadow rounded overflow-hidden" data-bs-ride="carousel">
              <div className="carousel-inner">
                <div className="carousel-item active" data-bs-interval="10000">
                  <img src="https://www.mobilitylive.es/wp-content/uploads/2023/06/ERP-software--800x400.png" className="d-block w-100" alt="Slide 1"/>
                </div>
                <div className="carousel-item" data-bs-interval="2000">
                  <img src="https://bettercloud.b-cdn.net/wp-content/uploads/2024/07/7thingstoconsider-buyingsoftware-800x400-1.png" className="d-block w-100" alt="Slide 2"/>
                </div>
                <div className="carousel-item">
                  <img src="https://www.xrite.com/-/media/modules/weblog/blog/mastering-color-consistency-with-quality-control-software/mastering-color-consistency_800x400.jpg?h=400&w=800&hash=091E9233DC5693A54AB1F52DF00A7263" className="d-block w-100" alt="Slide 3"/>
                </div>
              </div>
              
              <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>

          </div>
        </div>
      </div>
</>

);

}
export default Nosotros;