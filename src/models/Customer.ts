import Bill from "./Bill";

// Customer type
export default interface Customer {
  id: string;
  name?: string;
  phone?: string;
  address?: string;
  gender?: Gender;
  email?: string;
  idType?: IdType;
  idNumber?: string;
  state?: string;
  occupation?: string;
  nationality?: string;
  vechicleNo?: string;
  bills?: Bill[];
}