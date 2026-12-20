// Updated PrintSettings type with printer info
export type PrintSettings = {
    // Printer & layout
    printerType: "A4" | "THERMAL_58" | "THERMAL_80";
    orientation: "portrait" | "landscape"; // only relevant for A4
    paperWidth: "58mm" | "80mm"; // only relevant for thermal
    defaultCopies: number;
    includeDuplicate: boolean; // only for A4

    // Content & display
    showLogo: boolean;
    // showVat: boolean;
    includeAddress: boolean;
    showFooterNote: boolean;
    footerNote: string;
    fontSize: "small" | "medium" | "large";
    displayName: string;
    receiptLogoUrl: string;
    showSignature: boolean;

    // NEW PROPERTIES
    showCustomerCopyLabel: boolean;
    customerCopyLabel: string;
    showBusinessCopyLabel: boolean;
    businessCopyLabel: string;
};

export type ReceiptData = {
    // receiptNo: string;
    guest: string;
    items: { desc: string; amount: string }[];
    total: string;
    vat?: string;
    paymentMethod?: string;
    reference?: string;
    address?: string;
    discount?: string;
    amountInWords?: string;
    phone?: string;
    email?: string;
    website?: string;
    issuedBy?: string;
};