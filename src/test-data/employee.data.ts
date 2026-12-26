import type { EmployeeData } from '../pages/PimPage';

export function createEmployeeData(): EmployeeData {
  const uniqueSuffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return {
    firstName: 'Auto',
    middleName: 'Playwright',
    lastName: `User${uniqueSuffix.slice(-7)}`
  };
}