const ExportService = {
  exportScheduleToPDF: async (schedule: any[]) => {
    // Stub: generate PDF from schedule data
    return Promise.resolve('/tmp/schedule.pdf');
  },
  exportScheduleToExcel: async (schedule: any[]) => {
    // Stub: generate XLSX and return path
    return Promise.resolve('/tmp/schedule.xlsx');
  },
};

export default ExportService;
