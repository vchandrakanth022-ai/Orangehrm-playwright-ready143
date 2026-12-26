
import { test } from '../src/fixtures/test';
import { createEmployeeData } from '../src/test-data/employee.data';

test.describe('OrangeHRM PIM Tests', () => {
  test('should add a new employee', async ({ loggedIn, pimPage }) => {
    const employee = createEmployeeData();

    await pimPage.open();
    await pimPage.openAddEmployee();
    await pimPage.addEmployee(employee);
  });
});
