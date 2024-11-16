const MOCK_API_RESPONSE_DELAY = 100;

const mockDelay = () =>
  new Promise((resolve) => setTimeout(resolve, MOCK_API_RESPONSE_DELAY));

export { mockDelay };
