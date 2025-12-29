
import React from 'react';
import { Room, RoomType } from '../types';

interface RoomCardProps {
  room: Room;
  onUpdate: (id: string, updates: Partial<Room>) => void;
  onRemove: (id: string) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onUpdate, onRemove }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-slate-800 text-lg">{room.type}</h3>
          <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Dimensions</p>
        </div>
        <button 
          onClick={() => onRemove(room.id)}
          className="text-slate-300 hover:text-red-500 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Width (ft)</label>
          <input 
            type="number" 
            value={room.width}
            onChange={(e) => onUpdate(room.id, { width: Number(e.target.value) })}
            className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Length (ft)</label>
          <input 
            type="number" 
            value={room.length}
            onChange={(e) => onUpdate(room.id, { length: Number(e.target.value) })}
            className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Flooring</label>
          <select 
            value={room.flooring}
            onChange={(e) => onUpdate(room.id, { flooring: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Hardwood</option>
            <option>Carpet</option>
            <option>Polished Concrete</option>
            <option>Laminate</option>
            <option>Ceramic Tile</option>
            <option>Marble</option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-slate-600">Windows</label>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => onUpdate(room.id, { windows: Math.max(0, room.windows - 1) })}
              className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs hover:bg-slate-300"
            >-</button>
            <span className="text-sm font-bold w-4 text-center">{room.windows}</span>
            <button 
              onClick={() => onUpdate(room.id, { windows: room.windows + 1 })}
              className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs hover:bg-slate-300"
            >+</button>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400">
        <span>Area: {room.width * room.length} sq ft</span>
      </div>
    </div>
  );
};
