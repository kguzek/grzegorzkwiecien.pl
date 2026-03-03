import { API_URL } from "@/constants";

export const getImageUrl = (uuid: string, imageWidth?: number) => {
  const searchParams = new URLSearchParams();
  if (imageWidth != null) {
    searchParams.set("width", imageWidth.toString());
  }
  const query = searchParams.size === 0 ? "" : `?${searchParams.toString()}`;
  return `${API_URL}/assets/${uuid}${query}`;
};
