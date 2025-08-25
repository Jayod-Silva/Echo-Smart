import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import {
  CheckCircle, AlertCircle, RefreshCcw, Check, MailOpen, Mail, Clock, ChevronLeft, ChevronRight, Search
} from 'lucide-react';

interface Message {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
  noted: boolean;
}

const PAGE_SIZE = 10;

export function ContactSupport() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'noted' | 'pending'>('all');
  const [page, setPage] = useState(1);

  const fetchMessages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      console.error(error);
      showAlert('error', 'Failed to load messages.');
    } else {
      setMessages(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const showAlert = (type: 'success' | 'error', text: string) => {
    setAlert({ type, text });
    setTimeout(() => setAlert(null), 5000);
  };

  const markAsNoted = async (id: number) => {
    const { error } = await supabase
      .from('contact_messages')
      .update({ noted: true })
      .eq('id', id);

    if (error) {
      console.error(error);
      showAlert('error', 'Failed to mark as noted.');
    } else {
      showAlert('success', 'Marked as noted.');
      fetchMessages();
    }
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleString();

  // filtering
  const filtered = messages.filter(msg => {
    const matchesSearch =
      msg.name.toLowerCase().includes(search.toLowerCase()) ||
      msg.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'noted' && msg.noted) ||
      (statusFilter === 'pending' && !msg.noted);
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const total = filtered.length;
  const noted = filtered.filter(m => m.noted).length;
  const pending = total - noted;
  const lastMessage = filtered[0]?.created_at;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Alerts */}
      {alert && (
        <div className={`p-4 rounded-lg flex items-center ${
          alert.type === 'success' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
        }`}>
          {alert.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
          )}
          <span className={`text-sm font-medium ${
            alert.type === 'success' ? 'text-green-800' : 'text-red-800'
          }`}>
            {alert.text}
          </span>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-2">
        <h1 className="text-2xl font-bold text-gray-800">📨 Contact Messages</h1>
        <button onClick={fetchMessages} disabled={loading}
          className="flex items-center gap-1 text-sm text-blue-600 hover:underline">
          <RefreshCcw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white shadow rounded-lg p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-blue-600 font-semibold">
            <Mail className="w-5 h-5" /> Total
          </div>
          <div className="text-3xl font-bold text-gray-800">{total}</div>
        </div>
        <div className="bg-white shadow rounded-lg p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-green-600 font-semibold">
            <CheckCircle className="w-5 h-5" /> Noted
          </div>
          <div className="text-3xl font-bold text-gray-800">{noted}</div>
        </div>
        <div className="bg-white shadow rounded-lg p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-red-600 font-semibold">
            <MailOpen className="w-5 h-5" /> Pending
          </div>
          <div className="text-3xl font-bold text-gray-800">{pending}</div>
        </div>
        <div className="bg-white shadow rounded-lg p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-purple-600 font-semibold">
            <Clock className="w-5 h-5" /> Last Message
          </div>
          <div className="text-md text-gray-600">
            {lastMessage ? formatDate(lastMessage) : 'N/A'}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded-xl shadow border">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or email"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
          className="border rounded-lg px-3 py-2">
          <option value="all">All</option>
          <option value="noted">Noted</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Messages Table */}
      <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-x-auto">
        {loading ? (
          <div className="p-6 text-center text-gray-500">Loading messages...</div>
        ) : paged.length === 0 ? (
          <div className="p-6 text-center text-gray-500">No messages found.</div>
        ) : (
          <>
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-3 font-semibold">#</th>
                  <th className="p-3 font-semibold">Name</th>
                  <th className="p-3 font-semibold">Email</th>
                  <th className="p-3 font-semibold">Message</th>
                  <th className="p-3 font-semibold">Date</th>
                  <th className="p-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {paged.map((msg, idx) => (
                  <tr key={msg.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-3">{(page - 1) * PAGE_SIZE + idx + 1}</td>
                    <td className="p-3 font-medium">{msg.name}</td>
                    <td className="p-3 text-blue-600">{msg.email}</td>
                    <td className="p-3 whitespace-pre-wrap">{msg.message}</td>
                    <td className="p-3 text-gray-500">{formatDate(msg.created_at)}</td>
                    <td className="p-3">
                      {msg.noted ? (
                        <span className="text-green-600 flex items-center gap-1">
                          <Check className="w-4 h-4" /> Noted
                        </span>
                      ) : (
                        <button
                          onClick={() => markAsNoted(msg.id)}
                          className="text-sm text-green-600 hover:underline flex items-center gap-1">
                          <Check className="w-4 h-4" /> Mark as Noted
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-between items-center p-3 text-sm">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50 flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50 flex items-center gap-1"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
