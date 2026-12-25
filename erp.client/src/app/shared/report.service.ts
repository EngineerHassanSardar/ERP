import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ReportService {

  // ==================== CATEGORIES ====================
  private purchases = [
    { category: 'Chips',    unit: 'SFT',   salePrice: 7000, costPrice: 5600, qty: 990 },
    { category: 'Steel',    unit: 'KG',    salePrice: 4000, costPrice: 3900, qty: 16417 },
    { category: 'Khaka',    unit: 'SFT',   salePrice: 5000, costPrice: 2650, qty: 400 },
    { category: 'General',  unit: 'KG',    salePrice: 1720, costPrice: 1515, qty: 730 },
    { category: 'Cement',   unit: 'KG',    salePrice: 1736, costPrice: 1573, qty: 441 },
    { category: 'Crush',    unit: 'SFT',   salePrice: 7500, costPrice: 7250, qty: 98 },
    { category: 'SANATORY', unit: 'Piece', salePrice: 298,  costPrice: 186,  qty: 2010 },
    { category: 'Block',    unit: 'Piece', salePrice: 70,   costPrice: 65,   qty: 6902 },
    { category: 'Cement',   unit: 'Bag',   salePrice: 2600, costPrice: 2450, qty: 162 },
    { category: 'Block',    unit: 'Piece', salePrice: 400,  costPrice: 339,  qty: 50 },
    { category: 'Pellar',   unit: 'Piece', salePrice: 0,    costPrice: 0,    qty: 0 },
    { category: 'SANATORY', unit: 'KG',    salePrice: 0,    costPrice: 0,    qty: 0 }
  ];

  getCategoryStats() {
    const grouped: any = {};
    this.purchases.forEach(p => {
      if (!grouped[p.category]) {
        grouped[p.category] = {
          category: p.category, unit: p.unit,
          stockSP: 0, stockPP: 0, units: 0, profit: 0
        };
      }
      grouped[p.category].stockSP += p.salePrice * p.qty;
      grouped[p.category].stockPP += p.costPrice * p.qty;
      grouped[p.category].units   += p.qty;
      grouped[p.category].profit  += (p.salePrice - p.costPrice) * p.qty;
    });
    return Object.values(grouped).sort((a: any, b: any) => b.stockSP - a.stockSP);
  }

  getCategoryTotals() {
    const stats: any[] = this.getCategoryStats();
    return {
      stockSP: stats.reduce((s, c) => s + c.stockSP, 0),
      stockPP: stats.reduce((s, c) => s + c.stockPP, 0),
      units:   stats.reduce((s, c) => s + c.units, 0),
      profit:  stats.reduce((s, c) => s + c.profit, 0)
    };
  }

  getCategoryPieChart() {
    const stats: any[] = this.getCategoryStats();
    const total = stats.reduce((s, c) => s + c.stockSP, 0);
    return {
      labels: stats.map(c => c.category),
      series: stats.map(c => Number((c.stockSP / total * 100).toFixed(1)))
    };
  }

  // ==================== PROFIT BY AREA ====================
  private areas = [
    { areaName: 'Chips Palai',       profit: 14000.00 },
    { areaName: 'steel 1/2',         profit: 10672.00 },
    { areaName: 'Pakcem',            profit: 9960.00  },
    { areaName: 'Block 6"',          profit: 2425.00  },
    { areaName: 'steel 1/2 CC',      profit: 1000.00  },
    { areaName: '12ft pellar',       profit: 843.00   },
    { areaName: 'Crush 1/2',         profit: 750.00   },
    { areaName: '12 ft Pellar',      profit: 386.00   },
    { areaName: 'Block 4"',          profit: 40.00    },
    { areaName: 'Steel 1/2 special', profit: 8.00     }
  ];

  getAreaProfit() { return [...this.areas].sort((a, b) => b.profit - a.profit); }
  getAreaProfitTotals() { return { profit: this.areas.reduce((s, a) => s + a.profit, 0) }; }

  getAreaProfitChart() {
    const sorted = this.getAreaProfit();
    return {
      categories: sorted.map(a => a.areaName),
      series: [{ name: 'Profit', data: sorted.map(a => Number(a.profit.toFixed(2))) }]
    };
  }

  // ==================== TOTAL STOCK ====================
  getTotalStockSummary() {
    const catTotals = this.getCategoryTotals();
    return {
      netPurchasesPrice: 14216760,
      mazdoorPayable:    0,
      driversPayable:    -1000,
      otherAmounts:      0,
      totalPurchases:    14254637,
      totalSalePrice:    catTotals.stockSP,
      netProfit:         catTotals.profit,
      totalCurrentQty:   catTotals.units,
      totalPurchaseQty:  1571,
      profitAfterMazdoor: catTotals.profit - 0 - (-1000),
      totalSupplierBalance: -4672205
    };
  }

  // ==================== SUB PROJECT STOCK ====================
  private subProjects = [
    { subProject: 'Palai',       stockSP: 8928170, stockPP: 6602671, qty: 1390,  itemId: 2,  profit: 2325499 },
    { subProject: '1/2 Special', stockSP: 2514418, stockPP: 2472511, qty: 10477, itemId: 1,  profit: 41907   },
    { subProject: 'General',     stockSP: 1256460, stockPP: 1105707, qty: 730,   itemId: 2,  profit: 150753  },
    { subProject: 'PakCem',      stockSP: 765600,  stockPP: 693760,  qty: 441,   itemId: 6,  profit: 71840   },
    { subProject: '1/2',         stockSP: 735000,  stockPP: 710500,  qty: 98,    itemId: 1,  profit: 24500   },
    { subProject: '5/8',         stockSP: 735000,  stockPP: 714000,  qty: 3000,  itemId: 1,  profit: 21000   },
    { subProject: '1/4 Special', stockSP: 506496,  stockPP: 492592,  qty: 1986,  itemId: 1,  profit: 13904   },
    { subProject: 'Maple Leaf',  stockSP: 421200,  stockPP: 396900,  qty: 162,   itemId: 1,  profit: 24300   },
    { subProject: '6"',          stockSP: 406224,  stockPP: 378014,  qty: 5642,  itemId: 1,  profit: 28210   },
    { subProject: 'FPR',         stockSP: 245218,  stockPP: 196142,  qty: 1432,  itemId: 115, profit: 49076  },
    { subProject: 'UFWC',        stockSP: 193255,  stockPP: 177278,  qty: 482,   itemId: 65, profit: 15977   },
    { subProject: '8/8',         stockSP: 162500,  stockPP: 154700,  qty: 650,   itemId: 1,  profit: 7800    },
    { subProject: 'BURJ',        stockSP: 161280,  stockPP: 0,       qty: 96,    itemId: 75, profit: 161280  },
    { subProject: '4"',          stockSP: 75600,   stockPP: 70560,   qty: 1260,  itemId: 1,  profit: 5040    },
    { subProject: '6/8',         stockSP: 74480,   stockPP: 72352,   qty: 304,   itemId: 1,  profit: 2128    },
    { subProject: 'Block',       stockSP: 20000,   stockPP: 16950,   qty: 50,    itemId: 1,  profit: 3050    },
    { subProject: 'Pellar',      stockSP: 0,       stockPP: 0,       qty: 0,     itemId: 3,  profit: 0       }
  ];

  getSubProjectStats() { return [...this.subProjects].sort((a, b) => b.stockSP - a.stockSP); }
  getSubProjectTotals() {
    return {
      stockSP: this.subProjects.reduce((s, p) => s + p.stockSP, 0),
      stockPP: this.subProjects.reduce((s, p) => s + p.stockPP, 0),
      qty:     this.subProjects.reduce((s, p) => s + p.qty, 0),
      profit:  this.subProjects.reduce((s, p) => s + p.profit, 0)
    };
  }
  getSubProjectPieChart() {
    const items = this.subProjects.filter(s => s.stockSP > 0);
    const total = items.reduce((s, p) => s + p.stockSP, 0);
    return {
      labels: items.map(p => p.subProject),
      series: items.map(p => Number((p.stockSP / total * 100).toFixed(1)))
    };
  }

  // ==================== PURCHASE LIST ====================
  private purchaseInvoices = [
    { pno: 30, supplier: 'Asad', company: 'Scrap Dealer Chakd...', coInvoice: '', date: '2026-11-06', netAmount: 15400, paid: 400,   balance: 15000, receiver: 'admin', bankName: '', branchCode: '', items: [{ itemName: 'Pakcem', unitPrice: 1540, qty: 10, vehicleNo: '', totalAmount: 15400 }] },
    { pno: 28, supplier: 'Asad', company: 'Scrap Dealer Chakd...', coInvoice: '', date: '2026-11-03', netAmount: 15400, paid: 15400, balance: 0,     receiver: 'admin', bankName: '', branchCode: '', items: [{ itemName: 'Pakcem', unitPrice: 1540, qty: 10, vehicleNo: '', totalAmount: 15400 }] },
    { pno: 27, supplier: 'Asad', company: 'Scrap Dealer Chakd...', coInvoice: '', date: '2026-11-03', netAmount: 15400, paid: 0,     balance: 15400, receiver: 'admin', bankName: '', branchCode: '', items: [{ itemName: 'Pakcem', unitPrice: 1540, qty: 10, vehicleNo: '', totalAmount: 15400 }] }
  ];

  getPurchaseInvoices() { return this.purchaseInvoices; }
  getPurchaseReportTotals() {
    return {
      totalAmount:  this.purchaseInvoices.reduce((s, p) => s + p.netAmount, 0),
      totalPaid:    this.purchaseInvoices.reduce((s, p) => s + p.paid, 0),
      totalBalance: this.purchaseInvoices.reduce((s, p) => s + p.balance, 0)
    };
  }

  // ==================== EXPENSES ====================
  private expenses = [
    { id: 1, description: 'electricity 3phase', amount: 10.00, date: '2026-04-22', time: '3:54 PM', givenBy: 'online', otherDetails: '' }
  ];

  getExpenses() { return this.expenses; }

  getExpensesByPeriod(dateFrom: string, dateTo: string) {
    const from = new Date(dateFrom);
    const to   = new Date(dateTo);
    const filtered = this.expenses.filter(e => {
      const d = new Date(e.date);
      return d >= from && d <= to;
    });
    const grouped: any = {};
    filtered.forEach(e => {
      if (!grouped[e.description]) grouped[e.description] = { description: e.description, totalAmount: 0 };
      grouped[e.description].totalAmount += e.amount;
    });
    const rows: any[] = Object.values(grouped).sort((a: any, b: any) => b.totalAmount - a.totalAmount);
    const grandTotal = rows.reduce((s, r) => s + r.totalAmount, 0);
    return { rows, grandTotal };
  }

  getExpensesEachDay() {
    const grouped: any = {};
    this.expenses.forEach(e => {
      if (!grouped[e.date]) grouped[e.date] = { date: e.date, items: [] };
      grouped[e.date].items.push({ description: e.description, amount: e.amount });
    });
    return Object.values(grouped).sort((a: any, b: any) => b.date.localeCompare(a.date));
  }

  getExpenseTotals() {
    return { total: this.expenses.reduce((s, e) => s + e.amount, 0) };
  }

    // ==================== SALES ====================
  private sales = [
    { id: 1, invoiceNo: 'SAL-001', date: '2026-11-18', customer: 'Ahmed Traders', category: 'Cement', item: 'Cherat Cement 50kg', qty: 20, rate: 1736, amount: 34720, cost: 30800, profit: 3920 },
    { id: 2, invoiceNo: 'SAL-002', date: '2026-11-18', customer: 'Ahmed Traders', category: 'Steel',  item: 'Steel 1/2 inch',     qty: 100, rate: 4000, amount: 400000, cost: 390000, profit: 10000 },
    { id: 3, invoiceNo: 'SAL-003', date: '2026-11-17', customer: 'Build Corp',    category: 'Block',  item: 'Block 6"',           qty: 500, rate: 400, amount: 200000, cost: 169500, profit: 30500 },
    { id: 4, invoiceNo: 'SAL-004', date: '2026-11-17', customer: 'Build Corp',    category: 'Chips',  item: 'Chips Palai',        qty: 300, rate: 7000, amount: 2100000, cost: 1680000, profit: 420000 },
    { id: 5, invoiceNo: 'SAL-005', date: '2026-11-15', customer: 'Zainab Traders', category: 'Cement', item: 'Bestway Cement',    qty: 15, rate: 2600, amount: 39000, cost: 36750, profit: 2250 },
    { id: 6, invoiceNo: 'SAL-006', date: '2026-11-14', customer: 'Walk-in',        category: 'SANATORY', item: 'TP PIPE PN 16',    qty: 50, rate: 298, amount: 14900, cost: 9300, profit: 5600 },
    { id: 7, invoiceNo: 'SAL-007', date: '2026-11-12', customer: 'Ali Khan',       category: 'Block',  item: 'Block 4"',           qty: 200, rate: 70, amount: 14000, cost: 13000, profit: 1000 }
  ];

  getSales() { return this.sales; }

  // Customer-wise aggregated sales
  getCustomerSaleReport() {
    const grouped: any = {};
    this.sales.forEach(s => {
      if (!grouped[s.customer]) {
        grouped[s.customer] = { customer: s.customer, invoices: 0, totalQty: 0, totalAmount: 0, totalProfit: 0 };
      }
      grouped[s.customer].invoices++;
      grouped[s.customer].totalQty    += s.qty;
      grouped[s.customer].totalAmount += s.amount;
      grouped[s.customer].totalProfit += s.profit;
    });
    const rows: any[] = Object.values(grouped).sort((a: any, b: any) => b.totalAmount - a.totalAmount);
    return rows;
  }

  getCustomerSaleTotals() {
    return {
      invoices: this.sales.length,
      totalQty: this.sales.reduce((s, x) => s + x.qty, 0),
      totalAmount: this.sales.reduce((s, x) => s + x.amount, 0),
      totalProfit: this.sales.reduce((s, x) => s + x.profit, 0)
    };
  }

  // Filtered sale details
  getSaleDetails(customer: string = '', dateFrom: string = '', dateTo: string = '') {
    let result = this.sales;
    if (customer) result = result.filter(s => s.customer === customer);
    if (dateFrom) {
      const from = new Date(dateFrom);
      result = result.filter(s => new Date(s.date) >= from);
    }
    if (dateTo) {
      const to = new Date(dateTo);
      result = result.filter(s => new Date(s.date) <= to);
    }
    return result;
  }
}
