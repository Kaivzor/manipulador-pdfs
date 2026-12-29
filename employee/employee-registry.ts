import { Employee } from "./employee.js";

export const employees: Employee[] = [
  {
    id: "EMP001",
    name: "Gabriel Elias Ribeiro Coelho",
    registration: "94-24891",
    role: "Auxiliar de Cartório",
    signaturePath: "assets/signatures/minha-assinatura.png",
    active: true
  }
];

// Busca um funcionário pelo ID
export function getEmployeeById(
  id: string
): Employee | undefined {

  return employees.find(
    employee => employee.id === id
  );
}

// Lista todos os funcionários ativos
export function getActiveEmployees(): Employee[] {

  return employees.filter(
    employee => employee.active
  );
}

// Adiciona um novo funcionário ao registro
export function addEmployee(
  employee: Employee
): void {

  const alreadyExists = employees.some(
    existing => existing.id === employee.id
  );

  if (alreadyExists) {
    throw new Error(
      `Funcionário com ID ${employee.id} já cadastrado.`
    );
  }

  employees.push(employee);
}