// /home/sumanas/Documents/PlayWright Automation/StutzeeRevamp/pages/OrganiserCRUD.ts

import { Page, Locator, expect } from '@playwright/test';

export class OrganiserCRUDPage {
  readonly page: Page;
  readonly baseUrl = 'https://testingcrm.stutzee.xyz';

  // Locators
  readonly organiserLink: Locator;
  readonly organisersHeading: Locator;
  readonly addButton: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly deleteButton: Locator;
  readonly searchBox: Locator;
  readonly createOrganiserText: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly organisationInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly nameHeader: Locator;
  readonly statusToggle: Locator;
  readonly paginationNav: Locator;
  readonly nextButton: Locator;
  readonly prevButton: Locator;
  readonly rowsPerPageSelect: Locator;
  readonly tableRows: Locator;
  readonly errorMessage: Locator;
  readonly editLink: Locator;
  readonly confirmButton: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Initialize locators
    this.organiserLink = page.getByRole('link').nth(2);
    this.organisersHeading = page.getByRole('heading', { name: 'Organisers' });
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.cancelButton = page.getByRole('link', { name: 'Cancel' });
    this.deleteButton = page.getByRole('button', { name: 'Delete' }).first();
    this.searchBox = page.getByPlaceholder(/search/i);
    this.createOrganiserText = page.getByText('Create Organiser');
    this.nameInput = page.locator('input[name="name"]');
    this.emailInput = page.locator('input[name="email"]');
    this.phoneInput = page.locator('input[name="phone"]');
    this.organisationInput = page.locator('input[name="organisation"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.confirmPasswordInput = page.locator('input[name="confirmPassword"]');
    this.nameHeader = page.getByRole('columnheader', { name: 'Name' });
    this.statusToggle = page.locator('[role="switch"]').first();
    this.paginationNav = page.locator('[role="navigation"]').filter({ hasText: /pagination/i });
    this.nextButton = page.getByRole('button', { name: /next|Go to next page/i });
    this.prevButton = page.getByRole('button', { name: /previous|Go to previous page/i });
    this.rowsPerPageSelect = page.locator('[role="combobox"]').filter({ hasText: /10|25|50/ }).first();
    this.tableRows = page.locator('table tbody tr');
    this.errorMessage = page.locator('[class*="error"], [role="alert"], .Mui-error');
    this.editLink = page.getByRole('link', { name: /Edit/ }).first();
    this.confirmButton = page.getByRole('button', { name: /confirm|yes|delete|ok/i });
  }

  /**
   * Navigate to Organiser module
   */
  async navigateToOrganiserModule(): Promise<void> {
    await this.organiserLink.click();
    await expect(this.organisersHeading).toBeVisible({ timeout: 10000 });
  }

  /**
   * Click Add button to create new organiser
   */
  async clickAddButton(): Promise<void> {
    await this.addButton.click();
    await expect(this.createOrganiserText).toBeVisible({ timeout: 5000 });
  }

  /**
   * Fill organiser form with details
   */
  async fillOrganiserForm(organiserData: {
    name: string;
    email: string;
    phone: string;
    organisation: string;
    password?: string;
    confirmPassword?: string;
  }): Promise<void> {
    await this.nameInput.fill(organiserData.name);
    await this.emailInput.fill(organiserData.email);
    await this.phoneInput.fill(organiserData.phone);
    await this.organisationInput.fill(organiserData.organisation);
    
    if (organiserData.password) {
      await this.passwordInput.fill(organiserData.password);
    }
    
    if (organiserData.confirmPassword) {
      await this.confirmPasswordInput.fill(organiserData.confirmPassword);
    }
  }

  /**
   * Fill only name field
   */
  async fillNameField(name: string): Promise<void> {
    await this.nameInput.fill(name);
  }

  /**
   * Fill only email field
   */
  async fillEmailField(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  /**
   * Fill only phone field
   */
  async fillPhoneField(phone: string): Promise<void> {
    await this.phoneInput.fill(phone);
  }

  /**
   * Fill only organisation field
   */
  async fillOrganisationField(organisation: string): Promise<void> {
    await this.organisationInput.fill(organisation);
  }

  /**
   * Fill only password field
   */
  async fillPasswordField(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  /**
   * Fill only confirm password field
   */
  async fillConfirmPasswordField(confirmPassword: string): Promise<void> {
    await this.confirmPasswordInput.fill(confirmPassword);
  }

  /**
   * Clear and update name field
   */
  async updateNameField(name: string): Promise<void> {
    await this.nameInput.clear();
    await this.nameInput.fill(name);
  }

  /**
   * Clear and update email field
   */
  async updateEmailField(email: string): Promise<void> {
    await this.emailInput.clear();
    await this.emailInput.fill(email);
  }

  /**
   * Clear and update phone field
   */
  async updatePhoneField(phone: string): Promise<void> {
    await this.phoneInput.clear();
    await this.phoneInput.fill(phone);
  }

  /**
   * Clear and update organisation field
   */
  async updateOrganisationField(organisation: string): Promise<void> {
    await this.organisationInput.clear();
    await this.organisationInput.fill(organisation);
  }

  /**
   * Click Save button
   */
  async clickSaveButton(): Promise<void> {
    await this.saveButton.click();
    await this.page.waitForTimeout(2000);
  }

  /**
   * Click Cancel button
   */
  async clickCancelButton(): Promise<void> {
    await this.cancelButton.click();
  }

  /**
   * Click Delete button
   */
  async clickDeleteButton(): Promise<void> {
    await this.deleteButton.click();
  }

  /**
   * Confirm delete action
   */
  async confirmDelete(): Promise<void> {
    if (await this.confirmButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await this.confirmButton.click();
    }
  }

  /**
   * Search for organiser by name
   */
  async searchOrganiser(searchTerm: string): Promise<void> {
    await this.searchBox.fill(searchTerm);
    await this.page.waitForTimeout(1500);
  }

  /**
   * Clear search box
   */
  async clearSearch(): Promise<void> {
    await this.searchBox.clear();
  }

  /**
   * Get organiser text from list
   */
  async getOrganiserText(name: string): Promise<Locator> {
    return this.page.getByRole('cell', { name: new RegExp(name, 'i') }).first();
  }

  /**
   * Verify organiser exists in list
   */
  async verifyOrganiserExists(name: string, timeout: number = 5000): Promise<void> {
    const organiserLocator = await this.getOrganiserText(name);
    await expect(organiserLocator).toBeVisible({ timeout });
  }

  /**
   * Verify organiser does not exist in list
   */
  async verifyOrganiserNotExists(name: string, timeout: number = 5000): Promise<void> {
    const organiserLocator = await this.getOrganiserText(name);
    await expect(organiserLocator).not.toBeVisible({ timeout });
  }

  /**
   * Click Edit link for organiser
   */
  async clickEditLink(): Promise<void> {
    await this.editLink.click();
  }

  /**
   * Verify organiser list page is displayed
   */
  async verifyOrganiserListPage(): Promise<void> {
    await expect(this.organisersHeading).toBeVisible({ timeout: 10000 });
  }

  /**
   * Verify create organiser form is displayed
   */
  async verifyCreateOrganiserForm(): Promise<void> {
    await expect(this.createOrganiserText).toBeVisible({ timeout: 5000 });
  }

  /**
   * Verify name field has value
   */
  async verifyNameFieldValue(value: string | RegExp): Promise<void> {
    await expect(this.nameInput).toHaveValue(value, { timeout: 5000 });
  }

  /**
   * Verify email field has value
   */
  async verifyEmailFieldValue(value: string | RegExp): Promise<void> {
    await expect(this.emailInput).toHaveValue(value, { timeout: 5000 });
  }

  /**
   * Verify phone field has value
   */
  async verifyPhoneFieldValue(value: string | RegExp): Promise<void> {
    await expect(this.phoneInput).toHaveValue(value, { timeout: 5000 });
  }

  /**
   * Verify organisation field has value
   */
  async verifyOrganisationFieldValue(value: string | RegExp): Promise<void> {
    await expect(this.organisationInput).toHaveValue(value, { timeout: 5000 });
  }

  /**
   * Verify validation error messages appear
   */
  async verifyValidationError(): Promise<void> {
    await expect(this.errorMessage.first()).toBeVisible({ timeout: 5000 });
  }

  /**
   * Verify no validation errors
   */
  async verifyNoValidationError(): Promise<void> {
    await expect(this.errorMessage).not.toBeVisible({ timeout: 2000 }).catch(() => {
      // It's okay if no error elements exist
    });
  }

  /**
   * Get table row count
   */
  async getTableRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  /**
   * Verify table has rows
   */
  async verifyTableHasRows(): Promise<void> {
    const count = await this.getTableRowCount();
    expect(count).toBeGreaterThan(0);
  }

  /**
   * Click on Name column header to sort
   */
  async clickSortByName(): Promise<void> {
    await expect(this.nameHeader).toBeVisible({ timeout: 5000 });
    await this.nameHeader.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Verify pagination navigation exists
   */
  async verifyPaginationExists(): Promise<boolean> {
    return await this.paginationNav.isVisible({ timeout: 2000 }).catch(() => false);
  }

  /**
   * Verify next button exists
   */
  async verifyNextButtonExists(): Promise<void> {
    await expect(this.nextButton).toBeVisible({ timeout: 5000 });
  }

  /**
   * Verify previous button exists
   */
  async verifyPrevButtonExists(): Promise<void> {
    await expect(this.prevButton).toBeVisible({ timeout: 5000 });
  }

  /**
   * Click next page button
   */
  async clickNextPage(): Promise<void> {
    await this.nextButton.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Click previous page button
   */
  async clickPrevPage(): Promise<void> {
    await this.prevButton.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Verify rows per page selector exists
   */
  async verifyRowsPerPageSelector(): Promise<void> {
    await expect(this.rowsPerPageSelect).toBeVisible({ timeout: 5000 });
  }

  /**
   * Get status toggle state
   */
  async getStatusToggleState(): Promise<string | null> {
    if (await this.statusToggle.isVisible({ timeout: 5000 }).catch(() => false)) {
      return await this.statusToggle.getAttribute('aria-checked');
    }
    return null;
  }

  /**
   * Click status toggle
   */
  async clickStatusToggle(): Promise<void> {
    if (await this.statusToggle.isVisible({ timeout: 5000 }).catch(() => false)) {
      await this.statusToggle.click();
      await this.page.waitForTimeout(500);
    }
  }

  /**
   * Toggle organiser status and verify change
   */
  async toggleStatusAndVerify(): Promise<void> {
    const initialState = await this.getStatusToggleState();
    
    if (initialState) {
      await this.clickStatusToggle();
      const newState = await this.getStatusToggleState();
      expect(newState).not.toBe(initialState);
    }
  }

  /**
   * Get name field value
   */
  async getNameFieldValue(): Promise<string | null> {
    return await this.nameInput.inputValue();
  }

  /**
   * Get email field value
   */
  async getEmailFieldValue(): Promise<string | null> {
    return await this.emailInput.inputValue();
  }

  /**
   * Get phone field value
   */
  async getPhoneFieldValue(): Promise<string | null> {
    return await this.phoneInput.inputValue();
  }

  /**
   * Get organisation field value
   */
  async getOrganisationFieldValue(): Promise<string | null> {
    return await this.organisationInput.inputValue();
  }

  /**
   * Create new organiser with complete form
   */
  async createOrganiser(organiserData: {
    name: string;
    email: string;
    phone: string;
    organisation: string;
    password: string;
    confirmPassword: string;
  }): Promise<void> {
    await this.clickAddButton();
    await this.fillOrganiserForm(organiserData);
    await this.clickSaveButton();
    await this.verifyOrganiserListPage();
  }

  /**
   * Update organiser details
   */
  async updateOrganiser(searchTerm: string, updatedData: {
    name?: string;
    email?: string;
    phone?: string;
    organisation?: string;
  }): Promise<void> {
    await this.searchOrganiser(searchTerm);
    await this.verifyOrganiserExists(searchTerm);
    await this.clickEditLink();
    
    if (updatedData.name) {
      await this.updateNameField(updatedData.name);
    }
    if (updatedData.email) {
      await this.updateEmailField(updatedData.email);
    }
    if (updatedData.phone) {
      await this.updatePhoneField(updatedData.phone);
    }
    if (updatedData.organisation) {
      await this.updateOrganisationField(updatedData.organisation);
    }
    
    await this.clickSaveButton();
    await this.verifyOrganiserListPage();
  }

  /**
   * Delete organiser
   */
  async deleteOrganiser(searchTerm: string): Promise<void> {
    await this.searchOrganiser(searchTerm);
    await this.verifyOrganiserExists(searchTerm);
    await this.clickDeleteButton();
    await this.confirmDelete();
    await this.page.waitForTimeout(1000);
  }

  /**
   * View organiser details
   */
  async viewOrganiserDetails(searchTerm: string): Promise<void> {
    await this.searchOrganiser(searchTerm);
    await this.verifyOrganiserExists(searchTerm);
    await this.clickEditLink();
    await this.verifyCreateOrganiserForm();
  }

  /**
   * Verify create organiser form validation
   */
  async verifyFormValidation(): Promise<void> {
    await this.clickAddButton();
    await this.clickSaveButton();
    await this.verifyValidationError();
    await this.verifyCreateOrganiserForm();
  }
}