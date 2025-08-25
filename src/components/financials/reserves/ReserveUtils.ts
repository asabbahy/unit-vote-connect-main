
export class ReserveUtils {
  static calculateFundingPercentage(targetAmount: number, currentBalance: number): number {
    return targetAmount > 0 
      ? (currentBalance / targetAmount) * 100
      : 0;
  }
  
  static getFundingStatus(percentage: number): string {
    if (percentage >= 100) return 'Fully Funded';
    if (percentage >= 75) return 'Well Funded';
    if (percentage >= 50) return 'Adequately Funded';
    if (percentage >= 25) return 'Partially Funded';
    return 'Underfunded';
  }
  
  static getStatusColor(percentage: number): string {
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 75) return 'bg-green-400';
    if (percentage >= 50) return 'bg-yellow-400';
    if (percentage >= 25) return 'bg-amber-500';
    return 'bg-red-500';
  }
}
