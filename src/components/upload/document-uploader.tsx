"use client";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { UploadCloud, FileText, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";

type DocType = "GST_CERTIFICATE" | "PAN_CARD" | "BANK_STATEMENT" | "ITR" | "OTHER";

const ACCEPT = {
  "application/pdf": [".pdf"],
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/webp": [".webp"],
};

export function DocumentUploader({ loanId }: { loanId: string }) {
  const router = useRouter();
  const [type, setType] = useState<DocType>("GST_CERTIFICATE");
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) setFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPT,
    multiple: false,
    maxSize: 10 * 1024 * 1024,
  });

  function uploadWithProgress() {
    if (!file) return;
    setBusy(true);
    setProgress(0);

    const fd = new FormData();
    fd.append("file", file);
    fd.append("loanId", loanId);
    fd.append("type", type);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/uploads");
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      setBusy(false);
      if (xhr.status >= 200 && xhr.status < 300) {
        toast.success("Document uploaded");
        setFile(null);
        setProgress(0);
        router.refresh();
      } else {
        try {
          const j = JSON.parse(xhr.responseText);
          toast.error(j.error ?? "Upload failed");
        } catch {
          toast.error("Upload failed");
        }
      }
    };
    xhr.onerror = () => {
      setBusy(false);
      toast.error("Network error");
    };
    xhr.send(fd);
  }

  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-3 items-end">
        <div className="md:col-span-1 space-y-2">
          <label className="text-sm font-medium">Document type</label>
          <Select value={type} onValueChange={(v) => setType(v as DocType)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="GST_CERTIFICATE">GST certificate</SelectItem>
              <SelectItem value="PAN_CARD">PAN card</SelectItem>
              <SelectItem value="BANK_STATEMENT">Bank statement</SelectItem>
              <SelectItem value="ITR">ITR</SelectItem>
              <SelectItem value="OTHER">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div
        {...getRootProps()}
        className={`rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition ${
          isDragActive ? "border-primary bg-primary/5" : "border-input hover:bg-accent/40"
        }`}
      >
        <input {...getInputProps()} />
        <UploadCloud className="h-8 w-8 mx-auto text-muted-foreground" />
        <p className="mt-3 text-sm">
          {isDragActive ? "Drop the file here" : "Drag & drop a file, or click to choose"}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          PDF, PNG, JPG, WEBP · up to 10MB
        </p>
      </div>

      {file && (
        <div className="rounded-lg border p-4 flex items-center gap-3">
          <FileText className="h-5 w-5 text-primary shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-sm truncate">{file.name}</div>
            <div className="text-xs text-muted-foreground">
              {(file.size / 1024).toFixed(0)} KB
            </div>
            {busy && <Progress value={progress} className="mt-2" />}
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setFile(null)}
            disabled={busy}
          >
            <X className="h-4 w-4" />
          </Button>
          <Button size="sm" onClick={uploadWithProgress} disabled={busy}>
            {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Uploading</> : "Upload"}
          </Button>
        </div>
      )}
    </div>
  );
}
