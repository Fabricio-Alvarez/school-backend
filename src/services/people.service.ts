import axios from "axios";
import { parseFullName } from "../utils/name-parser";

export const peopleService = {
  async lookupByIdentification(identificationNumber: string) {
    try {
      const response = await axios.get(
        `https://api.hacienda.go.cr/fe/ae?identificacion=${identificationNumber}`,
        { timeout: 10000 },
      );

      const fullName = response.data?.nombre;
      if (!fullName || typeof fullName !== "string") {
        return { found: false };
      }

      const parsed = parseFullName(fullName);
      return {
        found: true,
        ...parsed,
      };
    } catch {
      return { found: false };
    }
  },
};
