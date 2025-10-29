export const AppHero = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) => {
  return (
    <div className="bg-blue-500 flex flex-col justify-center items-center h-54 text-white">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
};
