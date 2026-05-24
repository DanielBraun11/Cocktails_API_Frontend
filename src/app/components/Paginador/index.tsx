import "./style.css"

const Paginador = ({ next, prev, page, setPage }: {
    next: boolean,
    prev: boolean,
    page: number,
    setPage: (page: number) => void
}) => {
    return (
        <div className="PaginadorContainer">
            {prev && <button onClick={() => setPage(page - 1)}>Anterior</button>}
            <h2>{page}</h2>
            {next && <button onClick={() => setPage(page + 1)}>Siguiente</button>}
        </div>
    );
};

export default Paginador;