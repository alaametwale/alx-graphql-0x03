import { EpisodeCardProps } from "@/interfaces";

const EpisodeCard = ({ id, name, air_date, episode }: EpisodeCardProps) => {
  return (
    <div key={id} className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-xl font-semibold">{name}</h2>
      <p>{air_date}</p>
      <span>{episode}</span>
    </div>
  );
};

export default EpisodeCard;
