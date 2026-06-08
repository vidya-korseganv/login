type Props = {
  name: string;
  role: string;
};

function EmployeeCard({
  name,
  role,
}: Props) {
  return (
    <div className="border p-4 rounded">
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

export default EmployeeCard;
