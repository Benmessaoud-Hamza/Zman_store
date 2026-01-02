const GEMINI_API_STORE = "userApiKey";

export const saveGeminiApiKey = (key: string) => {
  localStorage.setItem(GEMINI_API_STORE, btoa(key));
};

export const getGeminiApiKey = (): string | null => {
  const encoded = localStorage.getItem(GEMINI_API_STORE);
  return encoded ? atob(encoded) : null;
};

export const deleteGeminiApiKey = () => {
  localStorage.removeItem(GEMINI_API_STORE);
};
