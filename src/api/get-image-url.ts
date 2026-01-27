import { API_URL } from "@/constants";

export const getImageUrl = (uuid: string) => `${API_URL}/assets/${uuid}`;
