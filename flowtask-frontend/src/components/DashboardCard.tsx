type Props = {
  title: string;
  value: number;
};

function DashboardCard(
  { title, value }: Props
) {

  return (

    <div className="card">

      <h3>{title}</h3>

      <h1>{value}</h1>

    </div>

  );
}

export default DashboardCard;