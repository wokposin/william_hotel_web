import React from "react";
import { FaTimes } from "react-icons/fa";
import Loan from "../../models/Loan";
import Leave from "../../models/Leave";

interface RequestDetailsModalProps {
    show: boolean;
    onClose: () => void;
    type: RequestType;
    data: Loan | Leave;
}

const RequestDetailsModal: React.FC<RequestDetailsModalProps> = ({
    show,
    onClose,
    type,
    data,
}) => {
    if (!show) return null;

    const staffName = data.staffName || "";

    let decidedByName = "";
    let decidedByPortfolio = "";

    if (data?.decidedBy) {
        decidedByName = (
            data?.decidedBy?.firstName + " "
            + data?.decidedBy?.lastName
        );

        decidedByPortfolio = data?.decidedBy?.portfolio;
    }

    const statusColor = {
        Pending: "bg-yellow-200 text-yellow-800",
        Approved: "bg-green-200 text-green-800",
        Rejected: "bg-red-200 text-red-800",
    } as const;

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div className="bg-white rounded-lg 
                w-full sm:w-[28rem] md:w-[30rem] lg:w-[35rem] 
                max-w-[90vw] p-6 shadow-lg animate-fadeIn 
                max-h-[80vh] overflow-y-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">
                        {type === "loan" ? "Loan Request Details" : "Leave Request Details"}
                    </h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-xl">
                        {FaTimes({})}
                    </button>
                </div>

                {/* Main Fields */}
                <div className="space-y-2">
                    {<DetailItem label="Staff ID" value={data?.staffId ?? ""} />}
                    {staffName && <DetailItem label="Staff Name" value={staffName} />}
                    {type === "loan" ? (
                        <>
                            <DetailItem label="Loan Amount" value={`₦${(data as Loan)?.amount?.toLocaleString()}`} />
                            <DetailItem label="Term" value={`${(data as Loan).month} months`} />
                        </>
                    ) : (
                        <>
                            <DetailItem label="Start Date" value={(data as Leave).start} />
                            <DetailItem label="End Date" value={(data as Leave).end} />
                        </>
                    )}
                    <DetailItem label="Application Date" value={data.createdAt} />
                    <DetailItem
                        label="Decision Date"
                        value={data.decisionDate}
                    />
                    <DetailItem
                        label="Status"
                        value={
                            <span className={`px-2 py-1 rounded-full text-sm font-semibold 
                              ${statusColor[
                                type === "loan"
                                    ? data.status as "Pending" | "Approved" | "Rejected"
                                    : data.status as "Pending" | "Approved" | "Rejected"
                                ]}`}>
                                {data.status}
                            </span>
                        }
                    />
                    {decidedByName && (
                        <DetailItem
                            label={`${data.status} By`}
                            value={decidedByName + ` ${decidedByPortfolio ? `(${decidedByPortfolio})` : ""}`}
                        />
                    )}

                </div>

                {/* Notes Section */}
                {data.reason && (
                    <div className="mt-4 p-3 bg-gray-50 rounded text-gray-700 text-sm break-words">
                        <strong>Reason:</strong> {data.reason}
                    </div>
                )}

                {/* {(data as Loan).remark && (
          <div className="mt-2 p-3 bg-gray-100 rounded text-gray-600 text-sm break-words">
            <strong>Remark:</strong> {(data as Loan).reson}
          </div>
        )} */}
            </div>
        </div>
    );
};

interface DetailItemProps {
    label: string;
    value: string | JSX.Element;
}

const DetailItem: React.FC<DetailItemProps> = ({ label, value }) => (
    <div className="flex justify-between border-b pb-1">
        <span className="font-medium text-gray-700">{label}:</span>
        <span className="text-gray-900">{value}</span>
    </div>
);

export default RequestDetailsModal;
