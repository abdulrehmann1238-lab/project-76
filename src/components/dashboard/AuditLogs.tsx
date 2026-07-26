import React from 'react';
import { ShieldCheck, Lock, Key, Server, Terminal, FileCode } from 'lucide-react';

export const AuditLogs: React.FC = () => {
  const logs = [
    { id: 'log-101', event: 'AES-256 Vector Re-Index', timestamp: '2026-07-26 04:30:12', ip: '192.168.1.1', status: 'VERIFIED', hash: '0x8f4a...29c' },
    { id: 'log-102', event: 'RAG Query Processed', timestamp: '2026-07-26 03:14:05', ip: '192.168.1.1', status: 'SUCCESS', hash: '0x3b1c...90e' },
    { id: 'log-103', event: 'Voice Sample Ingested', timestamp: '2026-07-25 21:45:00', ip: '192.168.1.1', status: 'SUCCESS', hash: '0x7e2d...41a' },
    { id: 'log-104', event: 'Persona Vault Mode Toggled (Active)', timestamp: '2026-07-25 18:20:10', ip: '192.168.1.1', status: 'SEALED LOG', hash: '0x1a9f...55b' },
    { id: 'log-105', event: 'Zero-Knowledge Key Handshake', timestamp: '2026-07-25 12:00:00', ip: '192.168.1.1', status: 'HANDSHAKE VERIFIED', hash: '0x9d00...11f' },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#ECE8DD]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39C8C]">IMMUTABLE AUDIT TRAIL</span>
          <h1 className="font-editorial text-4xl italic text-[#1C1A17]">Audit & Security Logs</h1>
          <p className="text-xs text-[#686052]">Zero-knowledge cryptographic event log for all memory queries and key accesses.</p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono text-sage-700 bg-sage-50 px-3 py-1 rounded-full border border-sage-500/20">
            LEDGER STATUS: IMMUTABLE SYNCHRONIZED
          </span>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl overflow-hidden shadow-subtle">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F4F2EB] font-mono text-[10px] uppercase text-[#A39C8C] border-b border-[#E1DCD0]">
            <tr>
              <th className="p-4">Event Description</th>
              <th className="p-4">Timestamp</th>
              <th className="p-4">Origin Host</th>
              <th className="p-4">Ledger Hash</th>
              <th className="p-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE8DD] font-mono text-[11px]">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-[#F4F2EB]/50 transition-colors">
                <td className="p-4 font-semibold text-[#1C1A17] font-sans">{log.event}</td>
                <td className="p-4 text-[#686052]">{log.timestamp}</td>
                <td className="p-4 text-[#A39C8C]">{log.ip}</td>
                <td className="p-4 text-[#686052]">{log.hash}</td>
                <td className="p-4 text-right text-sage-700 font-bold">{log.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};
