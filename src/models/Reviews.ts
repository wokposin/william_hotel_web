import Customer from "./Customer";
import Room from "./Room";

export default interface Review {
  id: string;
  review: string;
  rating: number;
  isResolved: boolean,
  room: Room;
  customer: Customer;
}
