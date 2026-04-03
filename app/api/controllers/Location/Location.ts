export type Location = {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
};

export type LocationQuery = {
  origin?: `${number},${number}`;
  radius?: number;
  size?: number;
};
