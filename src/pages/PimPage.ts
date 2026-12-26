import { expect, type Locator, type Page } from '@playwright/test';

export type EmployeeData = {
  firstName: string;
  middleName?: string;
  lastName: string;
};

export class PimPage {
  readonly addEmployeeLink: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly saveButton: Locator;

  constructor(private readonly page: Page) {
    this.addEmployeeLink = page.getByRole('link', { name: 'Add Employee' });
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.middleNameInput = page.getByPlaceholder('Middle Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.saveButton = page.getByRole('button', { name: 'Save' });
  }

  async open(): Promise<void> {
    await this.page.getByRole('link', { name: 'PIM', exact: true }).click();
    await expect(this.page).toHaveURL(/pim\/viewEmployeeList/);
  }

  async openAddEmployee(): Promise<void> {
    await this.addEmployeeLink.click();
    await expect(this.page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();
  }

  async addEmployee(employee: EmployeeData): Promise<void> {
    await this.firstNameInput.fill(employee.firstName);
    if (employee.middleName) {
      await this.middleNameInput.fill(employee.middleName);
    }
    await this.lastNameInput.fill(employee.lastName);
    await this.saveButton.click();
    await expect(this.page.getByText('Successfully Saved', { exact: false })).toBeVisible();
  }

  async searchEmployee(firstName: string, lastName: string): Promise<void> {
    await this.page.getByRole('link', { name: 'Employee List' }).click();
    const employeeNameInput = this.page.locator('form').getByPlaceholder('Type for hints...').first();
    await employeeNameInput.fill(firstName);

    const suggestion = this.page.locator('.oxd-autocomplete-option')
      .filter({ hasText: new RegExp(`${firstName}.*${lastName}`) });

    await expect(suggestion.first()).toBeVisible();
    await suggestion.first().click();
    await this.page.getByRole('button', { name: 'Search' }).click();

    const resultsTable = this.page.getByRole('table');
    await expect(resultsTable).toContainText(firstName);
    await expect(resultsTable).toContainText(lastName);
  }
}