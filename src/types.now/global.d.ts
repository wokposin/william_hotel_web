type OrderType = "" | "new" | "existing" | "room";

type PaymentType = "" | "Cash" | "POS" | "Transfer" | "Online";

type ServiceType = "drinks" | "foods" | "games" | "laundries";

type Gender = "male" | "female";

type IdType = "nin" | "passport";

type BookingAction = "book" | "reserve";

type BoolStr = "true" | "false";

type PaymentStatus = "Paid" | "Pending" | "Mixed";

type RequestType = "loan" | "leave";

type RequestStatus = "pending" | "approve" | "reject";

type PayRoll = { title: string; amount: string };