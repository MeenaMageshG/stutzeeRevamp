import { test, expect } from '@playwright/test';
import { login } from '../utils/login';
import { OrganiserCRUDPage } from '../pages/OrganiserCRUD';
import { EventCRUDPage } from '../pages/EventCRUD';
import { generateTestOrganiserData, generateTestEventData } from '../utils/testDataGenerator';

test.describe('Event Module - Complete Flow', () => {
  let organiserPage: OrganiserCRUDPage;
  let eventPage: EventCRUDPage;

  test.beforeEach(async ({ page }) => {
    organiserPage = new OrganiserCRUDPage(page);
    eventPage = new EventCRUDPage(page);
  });

  // TC001 - Complete Event Creation Flow
  test('TC001 - Create Event with Complete Flow', async ({ page }) => {
    // Step 1: Login to the CRM
    await login(page, 'admin@stutzee.com', '123456789');

    // Step 2: Navigate to Organiser module
    await organiserPage.navigateToOrganiserModule();

    // Step 3: Create a new organiser
    await organiserPage.clickAddButton();
    const organiserData = generateTestOrganiserData();
    await organiserPage.fillOrganiserForm(organiserData);
    await organiserPage.clickSaveButton();

    // Wait for organiser to be created and list to reload
    await page.waitForTimeout(2000);
    await expect(organiserPage.organisersHeading).toBeVisible({ timeout: 10000 });

    // Step 4: Refresh page to see the newly created organiser in list
    await page.reload();
    await expect(organiserPage.organisersHeading).toBeVisible({ timeout: 10000 });

    // Step 5: Click impersonate icon on the created organiser
    await eventPage.clickImpersonateIcon();

    // Step 6: Navigate to Event module from side menu
    await eventPage.navigateToEventModule();

    // Step 7: Create a new event
    const eventData = generateTestEventData();
    await eventPage.clickAddButton();
    await eventPage.fillEventForm(eventData);

    // Step 8: Save the event
    await eventPage.clickSaveButton();

    // Verify success
    await page.waitForTimeout(2000);
    await expect(eventPage.eventsHeading).toBeVisible({ timeout: 10000 });

    // Verify event appears in the list
    await eventPage.searchByEventName(eventData.name);
    await eventPage.verifyEventInList(eventData.name);
  });

  // TC002 - Create Multiple Events
  test('TC002 - Create Multiple Events', async ({ page }) => {
    // Login
    await login(page, 'admin@stutzee.com', '123456789');

    // Navigate to Organiser module
    await organiserPage.navigateToOrganiserModule();

    // Impersonate the first organiser
    await eventPage.clickImpersonateIcon();

    // Navigate to Event module
    await eventPage.navigateToEventModule();

    // Create first event
    const event1Name = `Event_1_${Date.now()}`;
    await eventPage.clickAddButton();
    await eventPage.fillEventForm({
      name: event1Name,
      description: 'First test event',
      date: new Date().toISOString().split('T')[0],
      time: '09:00',
      location: 'Location 1',
    });
    await eventPage.clickSaveButton();
    await page.waitForTimeout(1500);

    // Create second event
    const event2Name = `Event_2_${Date.now()}`;
    await eventPage.clickAddButton();
    await eventPage.fillEventForm({
      name: event2Name,
      description: 'Second test event',
      date: new Date().toISOString().split('T')[0],
      time: '14:00',
      location: 'Location 2',
    });
    await eventPage.clickSaveButton();
    await page.waitForTimeout(1500);

    // Verify both events exist
    await expect(eventPage.eventsHeading).toBeVisible({ timeout: 10000 });
    const initialCount = await eventPage.getRowCount();
    expect(initialCount).toBeGreaterThanOrEqual(2);
  });

  // TC003 - Search Event by Name
  test('TC003 - Search Event by Name', async ({ page }) => {
    // Login
    await login(page, 'admin@stutzee.com', '123456789');

    // Navigate to Organiser module
    await organiserPage.navigateToOrganiserModule();

    // Impersonate the first organiser
    await eventPage.clickImpersonateIcon();

    // Navigate to Event module
    await eventPage.navigateToEventModule();

    // Get initial row count
    let allRows = await eventPage.getRowCount();
    
    // If no events exist, create one first
    if (allRows === 0) {
      const eventName = `SearchTest_${Date.now()}`;
      await eventPage.clickAddButton();
      await eventPage.fillEventForm({
        name: eventName,
        description: 'Event for search testing',
        date: new Date().toISOString().split('T')[0],
        time: '10:00',
        location: 'Test Location',
        category: 'Conference',
      });
      await eventPage.clickSaveButton();
      await page.waitForTimeout(1500);
      
      // Refresh to see the event
      await page.reload();
      await expect(eventPage.eventsHeading).toBeVisible({ timeout: 10000 });
      allRows = await eventPage.getRowCount();
    }
    
    expect(allRows).toBeGreaterThan(0);

    // Get first event name from table
    const firstEventCell = page.locator('table tbody tr').first().locator('td').first();
    const eventNameToSearch = await firstEventCell.textContent();
    expect(eventNameToSearch).toBeTruthy();

    // Search by event name
    await eventPage.searchByEventName(eventNameToSearch || '');

    // Verify filtered results
    const filteredCount = await eventPage.getRowCount();
    expect(filteredCount).toBeLessThanOrEqual(allRows);
  });
});