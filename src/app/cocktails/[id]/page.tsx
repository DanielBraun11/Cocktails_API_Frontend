"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Cocktail } from "@/app/types/cocktails";
import api from "@/api/api";
import "./style.css";

const CocktailDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const [cocktail, setCocktail] = useState<Cocktail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        api
            .get<{ drinks: Cocktail[] }>(`/lookup.php?i=${id}`)
            .then((res) => setCocktail(res.data.drinks[0]))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (!cocktail) return <p>Cocktail not found.</p>;

    const ingredients = Array.from({ length: 15 }, (_, i) => cocktail[`strIngredient${i + 1}`]).filter(Boolean);

    return (
        <div className="CocktailDetail">
            <h1>{cocktail.strDrink}</h1>
            <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} />
            <p>{cocktail.strCategory} · {cocktail.strAlcoholic} · {cocktail.strGlass}</p>
            <h3>Ingredients</h3>
            <ul>
                {ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
            <h3>Instructions</h3>
            <p>{cocktail.strInstructions}</p>
        </div>
    );
};

export default CocktailDetailPage;
