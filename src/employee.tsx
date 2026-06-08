import { useQuery } from
"@tanstack/react-query";

type Employee = {
  id: string | number;
  firstName: string;
};

async function getEmployees(): Promise<Employee[]> {
  const response = await fetch("/api/employees");

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
}

function Employees() {
  const { data, isLoading } =
    useQuery({
      queryKey: ["employees"],
      queryFn: getEmployees,
    });

  if (isLoading)
    return <h1>Loading...</h1>;

  return (
    <div>
      {data?.map((emp: any) => (
        <div key={emp.id}>
          {emp.firstName}
        </div>
      ))}
    </div>
  );
}

export default Employees;