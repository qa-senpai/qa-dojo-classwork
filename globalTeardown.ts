import { FullConfig, request as req } from '@playwright/test';

async function globalTeardown(config: FullConfig) {
  console.log('=== running global teardown ===');
  console.log('=== running global teardown ===');
}

export default globalTeardown;
