function Boton({ texto, colorClase}){
    return(
        <button className={ `btn ${colorClase}`}>
            {texto}
        </button>
    );
}
export default Boton;