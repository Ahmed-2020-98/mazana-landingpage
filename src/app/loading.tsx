export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="relative mx-auto mb-6 h-16 w-16">
          <div className="absolute inset-0 animate-ping rounded-full bg-secondary/20" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-secondary" />
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-primary to-secondary" />
        </div>
        <p className="text-sm font-bold text-primary/40">جاري التحميل...</p>
      </div>
    </div>
  );
}
