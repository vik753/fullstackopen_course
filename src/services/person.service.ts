import axios from "axios";

export type PersonType = {
  name: string;
  number: string;
  id: string;
};

export const PersonService = {
  getPersons: async (): Promise<PersonType[]> => {
    try {
      const response = await axios.get<PersonType[]>(
        "http://localhost:3001/persons",
      );
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return response.data;
    } catch (err) {
      const error =
        err instanceof Error
          ? `We can't get persons. Please try again later. ${err.message}`
          : "We can't get persons. Please try again later.";
      throw new Error(error);
    }
  },
  postNewPerson: async (person: Partial<PersonType>): Promise<PersonType> => {
    try {
      const response = await axios.post(
        "http://localhost:3001/persons",
        person,
      );
      return response.data;
    } catch (err) {
      const error =
        err instanceof Error
          ? `We can't add a new person. Please try again later. ${err.message}`
          : "We can't add a new person. Please try again later.";
      throw new Error(error);
    }
  },
};
