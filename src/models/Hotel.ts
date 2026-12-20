import { PrintSettings } from "../types/print-setting";

// Customer type
export default interface Hotel {
  id: string;
  name: string;
  email: string;
  logo?: Blob;
  website?: string;
  subdomain?: string;
  phone: string;
  address: string;
  altPhone?: string;
  imagePath?: string;
  preference: {
    catRate: number,
    vatRate: number,
    serviceCharge: number,
    earlyCheckinAmount: number,
    shortTimeAmount: number,
    shortTimeDuration: number;
    lateCheckoutAmount: number,
    lateCheckoutDuration: number;
    currency: string,
    chat: boolean,
    loan: boolean,
    leave: boolean,
  };
  print?: PrintSettings;
  // setting: {
  //   vat: number;
  //   serviceCharge?: number;
  // }
}