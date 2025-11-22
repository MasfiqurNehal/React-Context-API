import Special from "./Special";

const Cousine = ({ name, asset }) => {
    return (
        <div>
            <h2>{name}</h2>
            {
                name === "Tom tom" && <Special asset={asset}></Special>
            }
        </div>
    );
};

export default Cousine;