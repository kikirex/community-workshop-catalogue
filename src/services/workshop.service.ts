import { workshops } from "../data/workshops.js";

export const getWorkshops = (): typeof workshops => {
  return workshops;
};