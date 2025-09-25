'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { useAppKit } from '@reown/appkit/react';
import { DollarSign, Wallet, Vote, AlertCircle, Info } from 'lucide-react';
import { formatCurrency, cn } from '@/lib/utils';
import { Ponder, EntryAmount } from '@/types';
import toast from 'react-hot-toast';

interface VotingInterfaceProps {
  ponder: Ponder;
  onVote: (optionId: string, amount: number, isFree: boolean) => void;
}

export function VotingInterface({ ponder, onVote }: VotingInterfaceProps) {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [selectedAmount, setSelectedAmount] = useState<EntryAmount | 0>(0);
  const [isFreeVote, setIsFreeVote] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { address, isConnected } = useAccount();
  const { open } = useAppKit();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isConnected) {
      open();
      return;
    }

    if (!selectedOption) {
      toast.error('Please select an option to vote on');
      return;
    }

    if (!isFreeVote && selectedAmount === 0) {
      toast.error('Please select an entry amount or choose free vote');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      onVote(selectedOption, isFreeVote ? 0 : selectedAmount, isFreeVote);
    } catch (error) {
      toast.error('Failed to submit vote');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedOptionData = ponder.options.find(opt => opt.id === selectedOption);
  const potentialWinnings = selectedOptionData && !isFreeVote ? 
    (selectedAmount / selectedOptionData.totalAmount) * ponder.totalPool : 0;

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Vote className="w-5 h-5 text-blue-400" />
        <h3 className="text-lg font-semibold text-white">Cast Your Vote</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Option Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Select Your Prediction
          </label>
          <div className="space-y-3">
            {ponder.options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedOption(option.id)}
                className={cn(
                  'w-full text-left p-4 border rounded-xl transition-all duration-200',
                  selectedOption === option.id
                    ? 'bg-blue-500/20 border-blue-500 text-blue-300'
                    : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:border-gray-600 hover:bg-gray-800/70'
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option.text}</span>
                  <div className="text-right text-sm">
                    <div className="text-blue-400 font-semibold">
                      {option.votes > 0 ? Math.round((option.votes / ponder.options.reduce((sum, opt) => sum + opt.votes, 0)) * 100) : 0}%
                    </div>
                    <div className="text-gray-400">
                      {option.votes} votes
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Vote Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Choose Vote Type
          </label>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Paid Vote */}
            <div className={cn(
              'border rounded-xl p-4 cursor-pointer transition-all duration-200',
              !isFreeVote
                ? 'bg-green-500/20 border-green-500'
                : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
            )}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="voteType"
                    checked={!isFreeVote}
                    onChange={() => setIsFreeVote(false)}
                    className="text-green-500 focus:ring-green-500"
                  />
                  <span className="font-medium text-white">Paid Vote</span>
                </div>
                <DollarSign className="w-5 h-5 text-green-400" />
              </div>
              <p className="text-sm text-gray-400 mb-3">
                Contribute to the pool and earn rewards if you're correct
              </p>
              
              {!isFreeVote && (
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-gray-400">
                    Entry Amount (USDC)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {ponder.entryAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setSelectedAmount(amount)}
                        className={cn(
                          'px-3 py-2 text-sm rounded-lg border transition-colors',
                          selectedAmount === amount
                            ? 'bg-green-500/20 border-green-500 text-green-400'
                            : 'bg-gray-700 border-gray-600 text-gray-300 hover:border-gray-500'
                        )}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Free Vote */}
            <div className={cn(
              'border rounded-xl p-4 cursor-pointer transition-all duration-200',
              isFreeVote
                ? 'bg-blue-500/20 border-blue-500'
                : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
            )}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="voteType"
                    checked={isFreeVote}
                    onChange={() => setIsFreeVote(true)}
                    className="text-blue-500 focus:ring-blue-500"
                  />
                  <span className="font-medium text-white">Free Vote</span>
                </div>
                <Vote className="w-5 h-5 text-blue-400" />
              </div>
              <p className="text-sm text-gray-400">
                Vote for free without affecting the prize pool
              </p>
            </div>
          </div>
        </div>

        {/* Potential Winnings */}
        {!isFreeVote && selectedOption && selectedAmount > 0 && (
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Info className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-medium">Potential Winnings</span>
            </div>
            <p className="text-white text-lg font-bold">
              {formatCurrency(potentialWinnings)}
            </p>
            <p className="text-green-400 text-sm">
              If "{selectedOptionData?.text}" wins and you vote with ${selectedAmount}
            </p>
          </div>
        )}

        {/* Warning for Free Votes */}
        {isFreeVote && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <AlertCircle className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-400 font-medium">Free Vote Notice</span>
            </div>
            <p className="text-yellow-400 text-sm">
              Free votes don't contribute to the prize pool and don't earn rewards, but they help show community sentiment.
            </p>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-4">
          {!isConnected ? (
            <button
              type="button"
              onClick={() => open()}
              className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
            >
              <Wallet className="w-5 h-5" />
              <span>Connect Wallet to Vote</span>
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting || !selectedOption || (!isFreeVote && selectedAmount === 0)}
              className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-400 text-white rounded-lg font-medium transition-colors"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Submitting Vote...</span>
                </div>
              ) : (
                `Submit ${isFreeVote ? 'Free ' : ''}Vote`
              )}
            </button>
          )}
        </div>

        {/* Voting Rules */}
        <div className="text-xs text-gray-400 space-y-1">
          <p>• Votes are final and cannot be changed</p>
          <p>• Paid votes contribute to the prize pool and earn rewards if correct</p>
          <p>• Free votes help gauge sentiment but don't earn rewards</p>
          <p>• Winners split the prize pool proportionally to their contribution</p>
        </div>
      </form>
    </div>
  );
}
