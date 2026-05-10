"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Copy, ExternalLink, Monitor, Code2, Download, Undo2 } from "lucide-react";

interface PreviewPanelProps {
  html: string;
  historyCount: number;
  onUndo: () => void;
  onExampleClick: (example: string) => void;
}

const EXAMPLES = [
  "App SaaS B2B",
  "E-commerce mode",
  "Coaching fitness",
  "Agence marketing",
];

export function PreviewPanel({
  html,
  historyCount,
  onUndo,
  onExampleClick,
}: PreviewPanelProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleCopy = async () => {
    if (!html) return;
    try {
      await navigator.clipboard.writeText(html);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = html;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
  };

  const handleOpenInTab = () => {
    if (!html) return;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  };

  const handleDownload = () => {
    if (!html) return;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `snappage-${Date.now()}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800 bg-zinc-900">
        <Monitor className="w-4 h-4 text-zinc-400" />
        <h2 className="text-sm font-semibold text-zinc-100">Preview</h2>
        {html && (
          <div className="flex items-center gap-1.5">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-zinc-500">
              {Math.round((html.length / 1024) * 10) / 10} KB
            </span>
          </div>
        )}
        <div className="flex gap-1.5 ml-auto">
          {historyCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={onUndo}
              className="h-7 text-xs gap-1.5"
            >
              <Undo2 className="w-3 h-3" />
              Annuler
              <span className="bg-zinc-700 text-zinc-300 rounded px-1 text-[10px]">
                {historyCount}
              </span>
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownload}
            disabled={!html}
            className="h-7 text-xs gap-1.5"
          >
            <Download className="w-3 h-3" />
            .html
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            disabled={!html}
            className="h-7 text-xs gap-1.5"
          >
            <Copy className="w-3 h-3" />
            Copier
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleOpenInTab}
            disabled={!html}
            className="h-7 text-xs gap-1.5"
          >
            <ExternalLink className="w-3 h-3" />
            Nouvel onglet
          </Button>
        </div>
      </div>

      {/* Preview area */}
      {html ? (
        <iframe
          ref={iframeRef}
          srcDoc={html}
          className="flex-1 w-full border-0"
          sandbox="allow-scripts allow-same-origin allow-forms"
          title="Landing page preview"
        />
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center">
            <Code2 className="w-8 h-8 text-zinc-600" />
          </div>
          <div>
            <p className="text-zinc-400 font-medium">Aucune page générée</p>
            <p className="text-zinc-600 text-sm mt-1">
              Décris ta landing page dans le chat ou clique un exemple
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 w-full max-w-sm mt-4">
            {EXAMPLES.map((example) => (
              <button
                key={example}
                onClick={() => onExampleClick(example)}
                className="bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 hover:bg-zinc-800 hover:text-zinc-200 transition-colors rounded-lg p-3 text-xs text-zinc-500 text-center cursor-pointer"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
