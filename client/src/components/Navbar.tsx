import { Link } from "react-router-dom"

const Navbar = () => {
    return (
        <header>
            <div className="container">
                <Link to='/'>
                <h1>
                    Mano pratymai
                </h1>
                </Link>
                <Link to="/newTask">
                <h3>Prideti nauja pratima</h3>
                </Link>
            </div>
        </header>
    )
}
   

 export default Navbar;