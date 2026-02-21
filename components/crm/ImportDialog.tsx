"use client";

import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Upload, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface ParsedRow {
  name: string;
  email?: string;
  phone?: string;
  instagram?: string;
  origin?: string;
  tags?: string;
  notes?: string;
}

interface ImportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImported: () => void;
}

export function ImportDialog({ open, onOpenChange, onImported }: ImportDialogProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<{
    imported: number;
    errors: { row: number; message: string }[];
  } | null>(null);

  const reset = () => {
    setRows([]);
    setResult(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setResult(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);

      if (lines.length < 2) {
        toast.error("Arquivo CSV deve ter cabecalho e pelo menos 1 linha de dados.");
        return;
      }

      const header = lines[0].split(",").map((h) => h.trim().toLowerCase());
      const nameIdx = header.findIndex((h) => h === "nome" || h === "name");

      if (nameIdx === -1) {
        toast.error("Coluna 'nome' obrigatoria no CSV.");
        return;
      }

      const parsed: ParsedRow[] = [];
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i]);
        const row: ParsedRow = { name: cols[nameIdx] ?? "" };

        for (let j = 0; j < header.length; j++) {
          const h = header[j];
          const val = cols[j] ?? "";
          if (h === "email") row.email = val || undefined;
          else if (h === "telefone" || h === "phone") row.phone = val || undefined;
          else if (h === "instagram") row.instagram = val || undefined;
          else if (h === "origem" || h === "origin") row.origin = val || undefined;
          else if (h === "tags") row.tags = val || undefined;
          else if (h === "notas" || h === "notes") row.notes = val || undefined;
        }

        if (row.name) parsed.push(row);
      }

      setRows(parsed);
    };
    reader.readAsText(file);
  };

  const handleImport = async () => {
    if (rows.length === 0) return;
    setImporting(true);
    try {
      const res = await fetch("/api/contacts/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rows }),
      });
      const data = await res.json();
      if (data.success) {
        setResult(data.data);
        if (data.data.imported > 0) {
          toast.success(`${data.data.imported} contato(s) importado(s)!`);
          onImported();
        }
        if (data.data.errors.length > 0) {
          toast.error(`${data.data.errors.length} erro(s) na importacao.`);
        }
      } else {
        toast.error(data.error || "Erro ao importar.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setImporting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) reset();
        onOpenChange(v);
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Importar Contatos (CSV)</DialogTitle>
          <DialogDescription>
            Selecione um arquivo CSV com colunas: nome, email, telefone,
            instagram, origem, tags, notas.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <input
              ref={fileRef}
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="block w-full text-sm text-muted-foreground file:mr-4 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
            />
            <a
              href="/templates/contacts-import-template.csv"
              download
              className="text-xs text-primary hover:underline whitespace-nowrap"
            >
              Baixar modelo
            </a>
          </div>

          {rows.length > 0 && !result && (
            <>
              <p className="text-sm text-muted-foreground">
                {rows.length} linha(s) encontrada(s). Preview das primeiras 5:
              </p>
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>#</TableHead>
                      <TableHead>Nome</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Telefone</TableHead>
                      <TableHead>Origem</TableHead>
                      <TableHead>Tags</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.slice(0, 5).map((row, i) => (
                      <TableRow key={i}>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell>{row.name}</TableCell>
                        <TableCell>{row.email ?? "-"}</TableCell>
                        <TableCell>{row.phone ?? "-"}</TableCell>
                        <TableCell>{row.origin ?? "manual"}</TableCell>
                        <TableCell>{row.tags ?? "-"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}

          {result && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium">
                  {result.imported} contato(s) importado(s)
                </span>
              </div>
              {result.errors.length > 0 && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    <span className="text-sm font-medium">
                      {result.errors.length} erro(s):
                    </span>
                  </div>
                  <div className="max-h-[150px] overflow-y-auto rounded-md border p-2 space-y-1">
                    {result.errors.map((err, i) => (
                      <p key={i} className="text-xs text-destructive">
                        <Badge variant="outline" className="mr-1">
                          Linha {err.row}
                        </Badge>
                        {err.message}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => {
              reset();
              onOpenChange(false);
            }}
          >
            {result ? "Fechar" : "Cancelar"}
          </Button>
          {!result && (
            <Button
              onClick={handleImport}
              disabled={importing || rows.length === 0}
              className="gap-2"
            >
              {importing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              Importar {rows.length > 0 ? `(${rows.length})` : ""}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Simple CSV line parser that handles quoted fields */
function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}
