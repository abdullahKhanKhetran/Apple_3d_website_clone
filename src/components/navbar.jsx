
import {navbarItems} from "../constants/index.js";

const Navbar = () => {
    return (
        <header>
            <nav>
               <img src="/logo.svg" alt = "logo" />

                <ul>
                    {navbarItems.map((link)=> (
                        <li key={link.label}>
                        <a href={link.label}>{link.label}</a>
                        </li>
                        ))
                    }

                </ul>

                <div className="flex-center gap-3">
                    <button>
                        <img src = "/search.svg" alt="search" />
                    </button>
                    <button>
                        <img src = "/cart.svg" alt="cart logo" />
                    </button>
                </div>
            </nav>
        </header>
    );
}
export default Navbar
