import Link from "next/link";
import "./style.css"

const NavigatorPages = () => {
    const enlaces = [
        { name: "Home", link: "/" },
        { name: "Cocktails", link: "/cocktails" },
    ];

    return (
        <div className="NavigatorContainer">
            {enlaces.map((e) => (
                <Link key={e.link} href={e.link}>{e.name}</Link>
            ))}
        </div>
    );
};

export default NavigatorPages;