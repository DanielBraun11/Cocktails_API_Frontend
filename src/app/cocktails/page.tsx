"use client";
import { useEffect, useState } from "react";
import { Cocktail } from "../types/cocktails";
import api from "@/api/api";
import Paginador from "../components/Paginador";
import CocktailCard from "../components/CocktailCard";
import "./style.css";

const PAGE_SIZE = 20;

const CocktailsPage = () => {
    const [cocktails, setCocktails] = useState<Cocktail[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    useEffect(() => {
        setLoading(true);
        const letters = "abcdefghijklmnopqrstuvwxyz".split("");
        Promise.all(letters.map((l) => api.get<{ drinks: Cocktail[] | null }>(`/search.php?f=${l}`)))
            .then((responses) => {
                const all = responses.flatMap((r) => r.data.drinks ?? []);
                setCocktails(all);
                setLoading(false);
            });
    }, []);

    const totalPages = Math.ceil(cocktails.length / PAGE_SIZE);
    const visible = cocktails.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <h1>Cocktails</h1>

            <div className="CocktailsGrid">
                {visible.map((c) => (
                    <CocktailCard key={c.idDrink} cocktail={c} />
                ))}
            </div>

            <Paginador
                next={page < totalPages}
                prev={page > 1}
                page={page}
                setPage={setPage}
            />
        </div>
    );
};

export default CocktailsPage;
