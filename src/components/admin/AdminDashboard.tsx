import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Shield, RefreshCw, User, Calendar, Lock } from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminDashboard() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('auth_logs')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching logs:', error);
    } else {
      setLogs(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-100 rounded-lg">
            <Shield className="w-6 h-6 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold">Admin Console</h1>
        </div>
        <button 
          onClick={fetchLogs}
          className="flex items-center gap-2 text-sm font-semibold bg-white border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh Data
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500 tracking-wider">Type</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500 tracking-wider">Identifier / Email</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500 tracking-wider">Credential</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500 tracking-wider">Details</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500 tracking-wider">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {logs.map((log) => (
                <motion.tr 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={log.id} 
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                      log.type === 'signup' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
                    }`}>
                      {log.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{log.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-600">{log.password}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-gray-500">
                      {log.full_name && <p>Name: {log.full_name}</p>}
                      {log.username && <p>User: @{log.username}</p>}
                      {log.details && <p className="text-blue-600 font-medium">{log.details}</p>}
                      {!log.full_name && !log.username && !log.details && <p>-</p>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Calendar className="w-4 h-4" />
                      {new Date(log.created_at).toLocaleString()}
                    </div>
                  </td>
                </motion.tr>
              ))}
              {logs.length === 0 && !loading && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500 font-medium">
                    No data captured yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
