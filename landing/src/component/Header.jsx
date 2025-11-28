import "./Header.css"
export default function Header(){
    return(
        <>
         <header>
            <nav>
                <a href="">Features</a>
                <a href="">Pricing</a>
                <a href="">About</a>
                <a href="">Contact</a>
            </nav>
            <div>
                <button className="Sign">Sign in</button>
                <button className="Get">Get started</button>
            </div>
         </header>
        </>
    );
}