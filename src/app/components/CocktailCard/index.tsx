import Link from "next/link";
import { Cocktail } from "@/app/types/cocktails";
import "./style.css"

const CocktailCard = ({ cocktail }: { cocktail: Cocktail }) => {
    return (
        <Link href={`/cocktails/${cocktail.idDrink}`}>
            <div className="ContainerCard">
                <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} />
                <h2>{cocktail.strDrink}</h2>
                <p>{cocktail.strCategory}</p>
                <p>{cocktail.strAlcoholic}</p>
            </div>
        </Link>
    );
};

export default CocktailCard;
