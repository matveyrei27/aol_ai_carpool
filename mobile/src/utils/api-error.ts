import axios from 'axios';

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (Array.isArray(message)) {
      return message.join('\n');
    }

    if (typeof message === 'string') {
      return message;
    }

    if (!error.response) {
      return 'Unable to connect to the server. Please try again.';
    }
  }

  return 'Something went wrong. Please try again.';
}