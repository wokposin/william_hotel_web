import React from "react";

interface Room {
  id: string;
  number: string;
  guest: string;
}

interface DeleteRoomModalProps {
  show: boolean;
  room: Room | null;
  onClose: () => void;
  onDelete: (roomId: string) => void;
}

const DeleteRoomModal: React.FC<DeleteRoomModalProps> = ({
  show,
  room,
  onClose,
  onDelete,
}) => {
  if (!show || !room) return null;

  const handleDelete = () => {
    onDelete(room.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-2 sm:px-0">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md animate-fadeIn">
        <h2 className="text-lg font-semibold mb-4 text-red-600">Delete Room</h2>
        <p className="mb-4">
          Are you sure you want to delete <strong>Room {room.number}</strong> booked by{" "}
          <strong>{room.guest}</strong>? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteRoomModal;
