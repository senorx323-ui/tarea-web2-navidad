import { Route, Routes, Link } from "react-router-dom";
import './estilonav.css'

import CuentaRegresiva from "./CuentaRegresiva";

function Pag0() {
    return (
        <div className="uno">

            <div className="izquierda">
                izquierda

                <div className="tarjeta">

                    <div className="contenido">

                        <span className="etiqueta">✦ UNA NAVIDAD DIFERENTE ✦</span>

                        <h1>¡Bienvenido!</h1>

                        <h2>La verdadera Navidad</h2>

                        <p>
                            La Navidad no se trata solamente de regalos,
                            luces o celebraciones. Es recordar el regalo
                            más grande que Dios nos dio: Jesucristo.
                        </p>

                        <div className="versiculo">
                            "Porque un niño nos es nacido,
                            hijo nos es dado..."
                            <strong>Isaías 9:6</strong>
                        </div>

                        { /* <button>Descubre su significado ✨</button> */ }

                    </div>

                </div>

            </div>

            <div className="derecha">
                derechaa

                <img
                    src="/img/carrusel1.jpg"
                    alt=""
                    className="imagen1"
                />

            </div>

        </div>
    );
}


function Pag1() {
    return (
        <div className="dos">

            <div className="izquierda">
                izquierda

                { /* CARRUSEL */ }

                <div
                    id="carouselExampleIndicators"
                    className="carousel slide"
                    data-bs-ride="carousel"
                >

                    <div className="carousel-indicators">

                        <button
                            type="button"
                            data-bs-target="#carouselExampleIndicators"
                            data-bs-slide-to="0"
                            className="active"
                            aria-current="true"
                        ></button>

                        <button
                            type="button"
                            data-bs-target="#carouselExampleIndicators"
                            data-bs-slide-to="1"
                        ></button>

                        <button
                            type="button"
                            data-bs-target="#carouselExampleIndicators"
                            data-bs-slide-to="2"
                        ></button>

                    </div>


                    <div className="carousel-inner">

                        <div className="carousel-item active">

                            <img
                                src="/img/carrusel1.jpg"
                                className="d-block w-100"
                                alt="Imagen 1"
                            />

                        </div>


                        <div className="carousel-item">

                            <img
                                src="/img/carrusel2.jpg"
                                className="d-block w-100"
                                alt="Imagen 2"
                            />

                        </div>


                        <div className="carousel-item">

                            <img
                                src="/img/carrusel3.jpg"
                                className="d-block w-100"
                                alt="Imagen 3"
                            />

                        </div>

                    </div>


                    <button
                        className="carousel-control-prev"
                        type="button"
                        data-bs-target="#carouselExampleIndicators"
                        data-bs-slide="prev"
                    >

                        <span className="carousel-control-prev-icon"></span>

                    </button>


                    <button
                        className="carousel-control-next"
                        type="button"
                        data-bs-target="#carouselExampleIndicators"
                        data-bs-slide="next"
                    >

                        <span className="carousel-control-next-icon"></span>

                    </button>

                </div>

                { /* CARRUSEL */ }

            </div>


            <div className="derecha">

                derecha

                <h3>
                    <u> EL NACIMIENTO DE JESUS </u>
                </h3>

                <p>
                    En Nazaret, el ángel Gabriel visitó a María para anunciarle
                    que tendría un hijo por obra del Espíritu Santo y que lo
                    llamaría Jesús. José, su prometido, aceptó cuidarlos tras
                    recibir un mensaje similar de un ángel en sueños.

                    Un edicto del emperador obligó a José y a María a viajar a
                    Belén para el censo. Como no había lugar en las posadas,
                    se refugiaron en un establo, donde nació Jesús y fue
                    acostado en un pesebre.

                    Esa misma noche, ángeles anunciaron el nacimiento a unos
                    pastores que cuidaban sus rebaños cerca de Belén. Los
                    pastores acudieron a adorar al niño.

                    Más adelante, unos sabios de Oriente siguieron una estrella
                    hasta encontrar al niño y le ofrecieron oro, incienso y
                    mirra. Advertidos en sueños para no volver con el rey
                    Herodes, tomaron otro camino, mientras José huyó con María
                    y Jesús a Egipto y luego regresó a establecerse en Nazaret.
                </p>

            </div>

        </div>
    );
}


function Pag2() {
    return (
        <div className="tres">

            <div className="izquierda">

                <div className="galeria">

                    <img src="/img/santa1.jpg" alt="Imagen 1" />

                    <img src="/img/santa2.jpg" alt="Imagen 2" />

                    <img src="/img/santa3.jpg" alt="Imagen 3" />

                    <img src="/img/santa4.jpg" alt="Imagen 4" />

                    <img src="/img/santa5}.jpg" alt="Imagen 5" />

                    <img src="/img/santa6.jpg" alt="Imagen 6" />

                </div>

            </div>


            <div className="derecha">

                <h5>
                    <center>
                        <u>LA VERDAVERA HISTORIA DE PAPANOEL</u>
                    </center>
                </h5>

                <p>
                    La figura de Papá Noel tiene su origen real en
                    "San Nicolás de Bari", un obispo cristiano del siglo IV
                    conocido por su generosidad hacia los pobres, cuya leyenda
                    se fusionó siglos después con tradiciones europeas
                    (como el "Sinterklaas" neerlandés) y fue moldeada
                    visualmente en el siglo XIX por escritores e ilustradores
                    estadounidenses como Clement Clarke Moore y Thomas Nast,
                    quienes ya lo retrataban como un hombre anciano, barrigón,
                    alegre y vestido de rojo antes de que existieran los
                    anuncios de refrescos.

                    Por lo tanto, es un mito que "Coca-Cola" inventara a
                    Papá Noel o le diera sus colores corporativos; lo que la
                    compañía hizo a partir de 1931, a través de las icónicas
                    ilustraciones de Haddon Sundblom, fue popularizar y
                    estandarizar a nivel mundial la imagen moderna que hoy
                    conocemos: un abuelo cálido, de rostro humano y expresivo,
                    consolidando su estética definitiva en la cultura pop global.
                </p>

            </div>

        </div>
    );
}


function Pag3() {
    return (
        <div className="cuatro">

            <div className="izquierda">

                <h1>🎄 ¡Navidad está cerca! 🎄</h1>

                <CuentaRegresiva />

            </div>


            <div className="derecha">

                <h2>La magia de la Navidad</h2>

                <p>
                    Cada vez falta menos para celebrar la Navidad.
                    Es tiempo de compartir, agradecer y disfrutar
                    junto a nuestros seres queridos.
                </p>

            </div>

        </div>
    );
}


function Pag4() {
    return (
        <div className="cinco">

            <div className="izquierda">

                <h2>🎄 Música y videos navideños</h2>

                <div className="video">

                    <iframe
                        src="https://www.youtube.com/embed/CRjbg0i-VRc"
                        title="Video navideño"
                        allowFullScreen
                    ></iframe>

                </div>

                <p>
                    Disfruta de un momento especial con este video navideño.
                </p>

            </div>


            <div className="derecha">

                <h2>Mis redes sociales</h2>

                <div className="redes">

                    <a
                        href="https://www.facebook.com/TU_PERFIL"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Facebook
                    </a>

                    <a
                        href="https://www.instagram.com/TU_PERFIL"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Instagram
                    </a>

                    <a
                        href="https://www.tiktok.com/@TU_PERFIL"
                        target="_blank"
                        rel="noreferrer"
                    >
                        TikTok
                    </a>

                    <a
                        href="https://wa.me/TU_NUMERO"
                        target="_blank"
                        rel="noreferrer"
                    >
                        WhatsApp
                    </a>

                </div>

            </div>

        </div>
    );
}


function Menu() {
    return (
        <div>

            <div className="titulo">
                <h1>
                    <strong> FELIZ NAVIDAD </strong>
                </h1>
            </div>


            <div className="opciones">

                <ul className="botones">

                    <li>
                        <Link to="/">
                            LA VERDADERA NAVIDAD
                        </Link>
                    </li>

                    <li>
                        <Link to="/pag1">
                            NACIMIENTO DE JESUS
                        </Link>
                    </li>

                    <li>
                        <Link to="/pag2">
                            PAPA-NOEL
                        </Link>
                    </li>

                    <li>
                        <Link to="/pag3">
                            CUENTA REGRESIVA
                        </Link>
                    </li>

                    <li>
                        <Link to="/pag4">
                            MAS
                        </Link>
                    </li>

                </ul>


                <Routes>

                    <Route
                        path="/"
                        element={<Pag0 />}
                    />

                    <Route
                        path="/pag1"
                        element={<Pag1 />}
                    />

                    <Route
                        path="/pag2"
                        element={<Pag2 />}
                    />

                    <Route
                        path="/pag3"
                        element={<Pag3 />}
                    />

                    <Route
                        path="/pag4"
                        element={<Pag4 />}
                    />

                </Routes>

            </div>


            <footer>

                <center>
                    creado por: EDGAR ALAN TAMBO CHOQUE
                </center>

            </footer>

        </div>
    );
}

export default Menu;