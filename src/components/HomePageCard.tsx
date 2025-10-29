import AppCard from "./AppCard";

export const HomePageCard = () => {
  const cardContent = [
    {
      title: "For Developers",
      subtitle: "Browse our React jobs ",
      button: (
        <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700">
          Browse Jobs
        </button>
      ),
    },
    {
      title: "For Recruiters",
      subtitle: "Post a React job ",
      button: (
        <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700">
          Post a Job
        </button>
      ),
    },
  ];
  return (
    <>
      {cardContent.map((card, index) => (
        <AppCard key={index}>
          <h1 className="text-xl font-semibold">{card.title}</h1>
          <p>{card.subtitle}</p>
          {card.button}
        </AppCard>
      ))}
    </>
  );
};
export default HomePageCard;
