import { useEffect } from "react";
import logo from "../assets/logo.png";
import './splashscreen.css';

function SplashScreen({ setShowSplash }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        } , 5000);
        return () => clearTimeout(timer);
    }, [setShowSplash]);

    return (
        <div className="splash-screen">
            <img src={logo} alt='Splash Screen ' />
        </div>
    );
}

export default SplashScreen;