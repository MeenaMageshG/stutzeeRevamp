import { Page, Locator, expect } from '@playwright/test';

export class EventCRUDPage {
  readonly page: Page;
  readonly baseUrl = 'https://testingcrm.stutzee.xyz';

  // Locators for Event Module
  readonly eventLink: Locator;
  readonly eventsHeading: Locator;
  readonly addButton: Locator;
  readonly saveButton: Locator;
  readonly updateButton: Locator;
  readonly cancelButton: Locator;
  readonly deleteButton: Locator;
  readonly searchBox: Locator;
  readonly createEventText: Locator;
  readonly eventNameInput: Locator;
  readonly eventDescriptionInput: Locator;
  readonly eventDateInput: Locator;
  readonly eventTimeInput: Locator;
  readonly eventLocationInput: Locator;
  readonly eventCategoryInput: Locator;
  readonly eventStatusInput: Locator;
  readonly tableRows: Locator;
  readonly errorMessage: Locator;
  readonly editLink: Locator;
  readonly confirmButton: Locator;
  readonly impersonateIcon: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators for Event module
    this.eventLink = page.getByRole('link').filter({ hasText: /event|Event/i }).first();
    this.eventsHeading = page.getByRole('heading', { name: /Events/i });
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.saveButton = page.getByRole('button', { name: 'Add' });
    this.updateButton = page.getByRole('button', { name: 'Update' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.deleteButton = page.getByRole('button', { name: 'Delete' }).first();
    this.searchBox = page.getByPlaceholder(/search/i);
    this.createEventText = page.getByText('Create Event');
    // Use getByRole and getByPlaceholder for form fields instead of name attributes
    this.eventNameInput = page.getByPlaceholder('Enter event title');
    this.eventDescriptionInput = page.getByRole('textbox', { name: /Description/i });
    this.eventDateInput = page.getByPlaceholder(/DD\/MM\/YYYY/);
    this.eventTimeInput = page.locator('input[type="time"]');
    this.eventLocationInput = page.getByPlaceholder('Enter event location');
    this.eventCategoryInput = page.getByRole('combobox');
    this.eventStatusInput = page.locator('input[name="status"]');
    this.tableRows = page.locator('table tbody tr');
    this.errorMessage = page.locator('[class*="error"], [role="alert"], .Mui-error');
    this.editLink = page.getByRole('link', { name: /Edit/ }).first();
    this.confirmButton = page.getByRole('button', { name: /confirm|yes|delete|ok/i });
    this.impersonateIcon = page.locator('button[title*="impersonate" i], button[aria-label*="impersonate" i]').first();
  }

  /**
   * Click impersonate icon on organiser row to enter organiser context
   */
  async clickImpersonateIcon(): Promise<void> {
    await expect(this.impersonateIcon).toBeVisible({ timeout: 5000 });
    await this.impersonateIcon.click();
    // Wait for impersonation to complete and page to load
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
    // Wait for side menu to update with organiser-specific links
    await this.page.waitForSelector('nav', { timeout: 5000 });
  }

  /**
   * Navigate to Event module from side menu or direct URL
   */
  async navigateToEventModule(): Promise<void> {
    // Wait a bit more for side menu to fully load
    await this.page.waitForTimeout(500);
    
    // Try different selectors to find the Event link
    const eventLinkByText = this.page.locator('a, button').filter({ hasText: /^[Ee]vent/ }).first();
    const eventLinkByHref = this.page.locator('a[href*="/event"]').first();
    
    let eventLinkToClick = null;
    
    // Check which link is visible
    if (await eventLinkByText.isVisible({ timeout: 2000 }).catch(() => false)) {
      eventLinkToClick = eventLinkByText;
    } else if (await eventLinkByHref.isVisible({ timeout: 2000 }).catch(() => false)) {
      eventLinkToClick = eventLinkByHref;
    }
    
    if (eventLinkToClick) {
      // Link is visible, click it
      await eventLinkToClick.click();
    } else {
      // Link not visible, navigate directly via URL
      await this.page.goto(`${this.baseUrl}/event`);
    }
    
    // Wait for Events heading to confirm navigation
    await expect(this.eventsHeading).toBeVisible({ timeout: 10000 });
  }

  /**
   * Click Add button to create new event
   */
  async clickAddButton(): Promise<void> {
    await expect(this.addButton).toBeVisible({ timeout: 5000 });
    await expect(this.addButton).toBeEnabled({ timeout: 5000 });
    await this.addButton.click();
    await expect(this.createEventText).toBeVisible({ timeout: 5000 });
  }

  /**
   * Fill event form with details
   */
  async fillEventForm(eventData: {
    name: string;
    description?: string;
    date: string;
    time?: string;
    location?: string;
    category?: string;
    status?: string;
  }): Promise<void> {
    // Wait for event title field to be visible
    await expect(this.eventNameInput).toBeVisible({ timeout: 5000 });
    await this.eventNameInput.fill(eventData.name);

    if (eventData.location) {
      await expect(this.eventLocationInput).toBeVisible({ timeout: 5000 });
      await this.eventLocationInput.fill(eventData.location);
    }

    // Handle date field - format as DD/MM/YYYY hh:mm aa
    if (eventData.date) {
      const dateObj = new Date(eventData.date);
      const formattedDate = dateObj.toLocaleDateString('en-GB');
      const time = eventData.time || '10:00';
      const formattedDateTime = `${formattedDate} ${time} AM`;
      
      const dateInputs = this.page.locator('input[placeholder*="DD/MM/YYYY"]');
      const firstDateInput = dateInputs.first();
      await expect(firstDateInput).toBeVisible({ timeout: 5000 });
      await firstDateInput.fill(formattedDateTime);
    }

    if (eventData.category) {
      await expect(this.eventCategoryInput).toBeVisible({ timeout: 5000 });
      await this.eventCategoryInput.click();
      // Select from dropdown
      const option = this.page.getByRole('option', { name: new RegExp(eventData.category, 'i') });
      if (await option.isVisible({ timeout: 2000 }).catch(() => false)) {
        await option.click();
      }
    }

    if (eventData.description) {
      await expect(this.eventDescriptionInput).toBeVisible({ timeout: 5000 });
      await this.eventDescriptionInput.fill(eventData.description);
    }
  }

  /**
   * Click Save button to create event
   */
  async clickSaveButton(): Promise<void> {
    await expect(this.saveButton).toBeVisible({ timeout: 5000 });
    await expect(this.saveButton).toBeEnabled({ timeout: 5000 });
    await this.saveButton.click();
  }

  /**
   * Click Cancel button
   */
  async clickCancelButton(): Promise<void> {
    await this.cancelButton.click();
  }

  /**
   * Search for event by name
   */
  async searchByEventName(eventName: string): Promise<void> {
    await this.searchBox.fill(eventName);
    await this.page.waitForTimeout(1500);
  }

  /**
   * Verify event is created and visible in list
   */
  async verifyEventInList(eventName: string): Promise<void> {
    const eventCell = this.page.getByRole('cell', { name: new RegExp(eventName, 'i') }).first();
    await expect(eventCell).toBeVisible({ timeout: 10000 });
  }

  /**
   * Get row count
   */
  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  /**
   * Click Edit link on first row
   */
  async clickEditFirstEvent(): Promise<void> {
    await this.editLink.click();
    await expect(this.updateButton).toBeVisible({ timeout: 5000 });
  }
}