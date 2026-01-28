'use server';

import * as Sentry from '@sentry/nextjs';

export const actionOne = async () => {
  return { success: true, message: `Lemon` };
};

export const actionTwo = async () => {
  return { success: true, message: `Hive` };
};

// Captured the error log automatically
export const actionThree = async () => {
  throw new Error('Error in 3rd action');
};

// Doesn't capture the error log
export const actionThreeHandled = async () => {
  try {
    throw new Error('Error in 3rd action (handled)');
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
  }
};

// Captured the error log manually
export const actionThreeHandledLog = async () => {
  try {
    throw new Error('Error in 3rd action (handled + log)');
  } catch (error) {
    Sentry.captureException(error);
  }
};
