import { ArrowLeft, CheckCircle2, Clock, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import { queryKeys } from '../lib/queryClient';
import { format, parseISO } from 'date-fns';

interface Fee {
  id: number;
  semester: string;
  amount: number;
  dueDate: string;
  paidDate: string | null;
  status: string;
}

interface FeesStatus {
  overallStatus: string;
  totalPaid: number;
  totalPending: number;
  totalAmount: number;
  feeRecords: Fee[];
}

function getGradientForStatus(status: string): string {
  switch (status) {
    case 'paid':
      return 'from-green-500 to-emerald-500';
    case 'pending':
    case 'upcoming':
      return 'from-orange-500 to-amber-500';
    case 'overdue':
      return 'from-red-500 to-orange-500';
    default:
      return 'from-gray-500 to-gray-600';
  }
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function Fees() {
  const navigate = useNavigate();

  const { data: feesStatus, isLoading, error } = useQuery<FeesStatus>({
    queryKey: queryKeys.fees.status,
    queryFn: () => apiClient.get('/fees/status'),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a] pb-6">
        <div className="sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 z-10">
          <div className="flex items-center gap-4 p-6">
            <button 
              onClick={() => navigate('/')} 
              className="p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl">Fee Status</h1>
              <p className="text-sm text-gray-400">Loading...</p>
            </div>
          </div>
        </div>
        <div className="px-6 pt-6 space-y-6">
          <div className="bg-[#1a1a1a] rounded-3xl p-8 animate-pulse">
            <div className="h-20 bg-gray-700 rounded mb-4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a] pb-6">
        <div className="sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 z-10">
          <div className="flex items-center gap-4 p-6">
            <button 
              onClick={() => navigate('/')} 
              className="p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl">Fee Status</h1>
              <p className="text-sm text-red-400">Error loading fees</p>
            </div>
          </div>
        </div>
        <div className="px-6 pt-6">
          <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-6 text-center">
            <p className="text-red-400">Failed to load fees. Please try again.</p>
          </div>
        </div>
      </div>
    );
  }

  const feeRecords = feesStatus?.feeRecords || [];
  const overallStatus = feesStatus?.overallStatus || 'unknown';
  const isAllPaid = overallStatus === 'paid';

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a] pb-6">
      {/* Header */}
      <div className="sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 z-10">
        <div className="flex items-center gap-4 p-6">
          <button 
            onClick={() => navigate('/')} 
            className="p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl">Fee Status</h1>
            <p className="text-sm text-gray-400">Payment history & status</p>
          </div>
        </div>
      </div>

      <div className="px-6 pt-6 space-y-6">
        {/* Current Status Card */}
        <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${isAllPaid ? 'from-green-600 via-green-500 to-emerald-500' : 'from-orange-600 via-orange-500 to-amber-500'} p-8 shadow-2xl ${isAllPaid ? 'shadow-green-500/30' : 'shadow-orange-500/30'}`}>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16" />
          
          <div className="relative text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="text-3xl mb-2">
              {isAllPaid ? 'All Fees Paid' : 'Pending Payments'}
            </div>
            <div className="text-sm opacity-90">
              {isAllPaid ? 'No pending payments' : 'Some fees are due'}
            </div>
          </div>
        </div>

        {/* Payment History */}
        {feeRecords.length > 0 && (
          <div>
            <h2 className="text-xl mb-4">Payment History</h2>
            <div className="space-y-4">
              {feeRecords.map((record) => {
                const gradient = getGradientForStatus(record.status);
                const dueDate = record.dueDate ? format(parseISO(record.dueDate), 'd MMM yyyy') : 'N/A';
                const paidDate = record.paidDate ? format(parseISO(record.paidDate), 'd MMM yyyy') : null;

                return (
                  <div 
                    key={record.id} 
                    className="group relative overflow-hidden bg-[#1a1a1a] rounded-3xl p-6 hover:bg-[#202020] transition-all duration-300 shadow-lg hover:shadow-2xl"
                  >
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient} opacity-5 rounded-full -mr-16 -mt-16 group-hover:opacity-10 transition-opacity`} />
                    
                    <div className="relative">
                      {/* Header */}
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg mb-1">{record.semester}</h3>
                          <div className={`text-3xl bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                            {formatCurrency(record.amount)}
                          </div>
                        </div>
                        {record.status === 'paid' ? (
                          <div className="flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full">
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="text-sm">Paid</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm capitalize">{record.status}</span>
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">Due Date:</span>
                          <span>{dueDate}</span>
                        </div>
                        {paidDate && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-400">Paid On:</span>
                            <span className="text-green-400">{paidDate}</span>
                          </div>
                        )}
                      </div>

                      {/* Action Button */}
                      {record.status !== 'paid' && (
                        <button className={`w-full py-3 rounded-2xl bg-gradient-to-r ${gradient} text-white flex items-center justify-center gap-2 hover:opacity-90 transition-opacity`}>
                          <CreditCard className="w-4 h-4" />
                          <span>Pay Now</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {feeRecords.length === 0 && (
          <div className="bg-[#1a1a1a] rounded-3xl p-8 text-center">
            <CreditCard className="w-12 h-12 mx-auto mb-4 text-gray-500" />
            <p className="text-gray-400">No fee records found</p>
          </div>
        )}
      </div>
    </div>
  );
}
