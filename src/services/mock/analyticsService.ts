// src/services/mock/analyticsService.ts

export interface SalesData {
  month: string
  amount: number // Dalam Rupiah
  itemsSold: number
}

const mockSalesData: SalesData[] = [
  { month: 'Jul', amount: 4500000, itemsSold: 1 },
  { month: 'Aug', amount: 12000000, itemsSold: 2 },
  { month: 'Sep', amount: 8500000, itemsSold: 2 },
  { month: 'Oct', amount: 25000000, itemsSold: 3 },
  { month: 'Nov', amount: 18000000, itemsSold: 2 },
  { month: 'Dec', amount: 32000000, itemsSold: 4 },
]

export const analyticsService = {
  async getSalesHistory(): Promise<SalesData[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockSalesData), 700)
    })
  },
}
