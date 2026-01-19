import { Download } from 'lucide-react';
import { toast } from 'sonner';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export function ExportButton() {
  const handleExport = async () => {
    toast.loading('Memproses export PDF...', { id: 'export-pdf' });

    try {
      // Wait a bit for toast to render
      await new Promise(resolve => setTimeout(resolve, 500));

      // Capture the dashboard
      const dashboardElement = document.getElementById('dashboard-content');
      if (!dashboardElement) {
        throw new Error('Dashboard content not found');
      }

      // Create canvas from HTML
      const canvas = await html2canvas(dashboardElement, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#f9fafb',
      });

      // Create PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297; // A4 height in mm

      // Add more pages if content is longer
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= 297;
      }

      // Save PDF
      const filename = `Dashboard_Pemkot_Semarang_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(filename);

      toast.success('Dashboard berhasil diexport ke PDF!', {
        id: 'export-pdf',
        description: filename,
      });
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Gagal export PDF', {
        id: 'export-pdf',
        description: 'Terjadi kesalahan saat membuat PDF',
      });
    }
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/20 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
    >
      <Download className="w-4 h-4" />
      <span className="text-sm font-medium">Export PDF</span>
    </button>
  );
}