import React, { useState } from "react";

interface Room {
  id: string;
  number: string;
  guest: string;
  checkIn: string;
  checkOut: string;
  paymentStatus: string
}

interface ChangeRoomModalProps {
  show: boolean;
  rooms: Room[];
  onClose: () => void;
  onChangeRoom: (roomId: string, newRoomNumber: string) => void;
}

const availableRooms = ["101", "102", "103", "104", "201", "202"]; // sample available rooms

const ChangeRoomModal: React.FC<ChangeRoomModalProps> = ({
  show,
  rooms,
  onClose,
  onChangeRoom,
}) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(rooms[0]?.id || "");
  const [newRoomNumber, setNewRoomNumber] = useState<string>(rooms[0]?.number || "");

  if (!show) return null;

  const handleSave = () => {
    onChangeRoom(selectedRoomId, newRoomNumber);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-2 sm:px-0">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md animate-fadeIn">
        <h2 className="text-lg font-semibold mb-4">Change Room</h2>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Select Room to Change:</label>
          <select
            className="w-full border rounded px-3 py-2"
            value={selectedRoomId}
            onChange={(e) => {
              const room = rooms.find((r) => r.id === e.target.value);
              setSelectedRoomId(e.target.value);
              setNewRoomNumber(room?.number || "");
            }}
          >
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                Room {room.number} — Guest: {room.guest}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">New Room Number:</label>
          <select
            className="w-full border rounded px-3 py-2"
            value={newRoomNumber}
            onChange={(e) => setNewRoomNumber(e.target.value)}
          >
            {availableRooms.map((roomNumber) => (
              <option key={roomNumber} value={roomNumber}>
                {roomNumber}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangeRoomModal;
