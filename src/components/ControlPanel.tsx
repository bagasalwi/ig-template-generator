import React from "react";
import { Upload, Type, Hash, Image as ImageIcon, Download } from "lucide-react";

interface ControlPanelProps {
  title: string;
  setTitle: (value: string) => void;
  source: string;
  setSource: (value: string) => void;
  showNewsBadge: boolean;
  setShowNewsBadge: (value: boolean) => void;
  newsBadgeText: string;
  setNewsBadgeText: (value: string) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onLogoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onExport: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  title,
  setTitle,
  source,
  setSource,
  showNewsBadge,
  setShowNewsBadge,
  newsBadgeText,
  setNewsBadgeText,
  onImageUpload,
  onLogoUpload,
  onExport,
}) => {
  return (
    <div className="flex h-full w-full flex-col gap-6 rounded-xl bg-white p-6 shadow-xl border border-gray-100 overflow-y-auto">
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-xl font-bold text-gray-800">Controls</h2>
        <p className="text-sm text-gray-500">Customize your template</p>
      </div>

      {/* Title Input */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <Type className="h-4 w-4" />
          Headline
        </label>
        <textarea
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter your headline..."
          className="w-full rounded-lg border border-gray-200 p-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 min-h-[100px] resize-y"
        />
      </div>

      {/* Source Input */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <Hash className="h-4 w-4" />
          Source Name
        </label>
        <input
          type="text"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          placeholder="e.g. DAILY NEWS"
          className="w-full rounded-lg border border-gray-200 p-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {/* News Badge Toggle & Text */}
      <div className="space-y-3 rounded-lg border border-gray-100 p-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            Show News Badge
          </span>
          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              checked={showNewsBadge}
              onChange={(e) => setShowNewsBadge(e.target.checked)}
              className="peer sr-only"
            />
            <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300"></div>
          </label>
        </div>
        {showNewsBadge && (
          <input
            type="text"
            value={newsBadgeText}
            onChange={(e) => setNewsBadgeText(e.target.value)}
            placeholder="Badge Text (e.g. News)"
            className="w-full rounded-lg border border-gray-200 p-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        )}
      </div>

      {/* Logo Upload */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <ImageIcon className="h-4 w-4" />
          Logo Image
        </label>
        <div className="relative">
          <input
            type="file"
            accept="image/*"
            onChange={onLogoUpload}
            className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
          />
          <div className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-4 text-sm text-gray-500 hover:bg-gray-100 transition-colors">
            <Upload className="h-4 w-4" />
            <span>Upload Logo</span>
          </div>
        </div>
      </div>

      {/* Image Upload */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <ImageIcon className="h-4 w-4" />
          Background Image
        </label>
        <div className="relative">
          <input
            type="file"
            accept="image/*"
            onChange={onImageUpload}
            className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
          />
          <div className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-4 text-sm text-gray-500 hover:bg-gray-100 transition-colors">
            <Upload className="h-4 w-4" />
            <span>Click to upload image</span>
          </div>
        </div>
      </div>

      <div className="flex-1" />

      {/* Export Button */}
      <button
        onClick={onExport}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-black py-4 text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <Download className="h-5 w-5" />
        <span className="font-bold">Download Image</span>
      </button>
    </div>
  );
};
