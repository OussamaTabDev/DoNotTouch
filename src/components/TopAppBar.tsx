interface TopAppBarProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export default function TopAppBar({ title, showBack, onBack, rightAction }: TopAppBarProps) {
  return (
    <header className="bg-surface sticky top-0 z-50 flex items-center justify-between px-margin-mobile w-full h-16">
      <div className="flex items-center gap-4">
        {showBack && (
          <button onClick={onBack} className="p-2 hover:bg-surface-container-high transition-colors rounded-full active:scale-95">
            <span className="material-symbols-outlined text-on-surface">arrow_back</span>
          </button>
        )}
        <h1 className="text-headline-md font-bold text-primary">{title}</h1>
      </div>
      {rightAction && (
        <div className="flex items-center gap-4">{rightAction}</div>
      )}
    </header>
  );
}
