const API_URL = import.meta.env.VITE_API_URL;
export const useFilesApi = () => {
  return {
    getImageUrl: (ref) => {
      if (!ref) {
        return "/assets/img/no-product.png";
      }
      return `${API_URL}/files/images/${ref}`;
    },
  };
};
