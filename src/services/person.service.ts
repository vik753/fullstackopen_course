import axios from "axios";

export type PersonType = {
  name: string;
  number: string;
  id: string;
};

const BASE_URL = "http://localhost:3001/persons";

export const PersonService = {
  getPersons: async (): Promise<PersonType[]> => {
    try {
      const response = await axios.get<PersonType[]>(BASE_URL);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return response.data;
    } catch (err) {
      throw new Error(
        err instanceof Error
          ? err.message
          : "We can't get persons. Please try again later.",
      );
    }
  },
  postNewPerson: async (person: Partial<PersonType>): Promise<PersonType> => {
    try {
      const response = await axios.post(BASE_URL, person);
      return response.data;
    } catch (err) {
      throw new Error(
        err instanceof Error
          ? err.message
          : "We can't add a new person. Please try again later.",
      );
    }
  },
  editPerson: async (person: PersonType): Promise<void> => {
    try {
      const response = await axios.put(`${BASE_URL}/${person.id}`, person);
      return response.data;
    } catch (err) {
      throw new Error(
        err instanceof Error
          ? err.message
          : "We can't edit this person. Please try again later.",
      );
    }
  },
  deletePerson: async (id: string): Promise<void> => {
    try {
      await axios.delete(`${BASE_URL}/${id}`);
    } catch (err) {
      throw new Error(
        err instanceof Error
          ? err.message
          : "We can't delete a person. Please try again later.",
      );
    }
  },
};
