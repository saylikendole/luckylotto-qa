import { Locator, Page } from '@playwright/test';

// Shared helpers for every page object.
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** testID in the app becomes data-testid on web. */
  protected byTestId(id: string): Locator {
    return this.page.getByTestId(id);
  }

  get backToLobbyButton(): Locator {
    return this.byTestId('back-to-lobby');
  }

  async backToLobby(): Promise<void> {
    await this.backToLobbyButton.click();
  }
}
