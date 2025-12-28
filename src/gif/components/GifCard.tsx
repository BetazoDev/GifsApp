import { type FC } from "react";
import { type Gif } from "../../gif/interfaces/gif.interface";

interface Props {
  gifS: Gif[];
}

export const GifCard: FC<Props> = ({ gifS }) => {
  return (
    <div className="gifs-container">
      {gifS.map((gif) => (
        <div key={gif.id} className="gif-card">
          <img src={gif.url} alt={gif.title} />
          <h3>{gif.title}</h3>
          <p>
            {" "}
            {gif.width}x{gif.height} (1.5mb)
          </p>
        </div>
      ))}
    </div>
  );
};
