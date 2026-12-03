import {Link} from "react-router-dom"
import Carousel from "../Carousel/Carousel"


import "./frontDesk.css";

function FrontDesk({}){
    return (
        <main className="page_content">
            <section className="home_page">
                <p className="eyebrow">SEU ESPAÇO DE CINEMA</p>

                <h1>Bem-vindo ao Filminis!</h1>

                <p>
                    Descubra filmes, conheça novas histórias e organize
                    os seus favoritos em um só lugar.
                </p>

                <Link className="primary_link" to="/filmes">
                    Explorar filmes
                </Link>
            </section>

            <Carousel />

        </main>
  );
}

export default FrontDesk;



