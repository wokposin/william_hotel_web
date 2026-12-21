 export default interface Permission {
  name: string;
  displayName: string;
  type: "view" | "action";
  description: string;
  value?: boolean;
  required?: boolean;
}