"use client";

import { useState, useRef, useCallback, type DragEvent } from "react";
import { useProjects } from "@/hooks/use-projects";
import { useBusinessId } from "@/hooks/use-business-fetch";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  Upload,
  FileAudio,
  FileText,
  X,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { MAX_FILE_SIZE, ACCEPTED_UPLOAD_TYPES } from "@/lib/constants";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function NewMeetingPage() {
  const router = useRouter();
  const businessId = useBusinessId();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16));
  const [projectId, setProjectId] = useState<string>("");
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [transcriptionText, setTranscriptionText] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { projects } = useProjects();
  const [activeTab, setActiveTab] = useState("upload");

  const handleFile = useCallback((file: File) => {
    if (!(ACCEPTED_UPLOAD_TYPES as readonly string[]).includes(file.type)) {
      toast.error("Formato nao suportado. Use MP3, M4A, WAV, WEBM, MP4 ou MOV.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      toast.error(
        `Arquivo muito grande (${formatFileSize(file.size)}). Maximo: 100MB.`
      );
      return;
    }
    setAudioFile(file);
  }, []);

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  // Submit audio/video for transcription
  const handleSubmitAudio = async () => {
    if (!title.trim()) {
      toast.error("Informe o titulo da reuniao.");
      return;
    }
    if (!date) {
      toast.error("Informe a data da reuniao.");
      return;
    }
    if (!audioFile) {
      toast.error("Selecione um arquivo de audio ou video.");
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("audio", audioFile);
      formData.append("title", title.trim());
      formData.append("date", date);
      if (projectId) formData.append("projectId", projectId);

      const response = await fetch("/api/transcribe", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!result.success) {
        toast.error(result.error || "Erro ao processar reuniao.");
        return;
      }

      toast.success("Reuniao transcrita com sucesso!");
      router.push(`/meetings/${result.data.meetingId}`);
    } catch {
      toast.error("Erro de conexao. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit transcription text directly
  const handleSubmitTranscription = async () => {
    if (!title.trim()) {
      toast.error("Informe o titulo da reuniao.");
      return;
    }
    if (!date) {
      toast.error("Informe a data da reuniao.");
      return;
    }
    if (!transcriptionText.trim()) {
      toast.error("Cole ou digite a transcricao.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/meetings/from-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          date,
          projectId: projectId || null,
          transcription: transcriptionText.trim(),
          business_id: businessId,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        toast.error(result.error || "Erro ao salvar reuniao.");
        return;
      }

      toast.success("Reuniao salva com sucesso!");
      router.push(`/meetings/${result.data.id}/review`);
    } catch {
      toast.error("Erro de conexao. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Voltar para reunioes"
          onClick={() => router.push("/meetings")}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Nova Reuniao</h1>
          <p className="text-muted-foreground">
            Envie uma gravacao ou cole a transcricao
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detalhes da Reuniao</CardTitle>
          <CardDescription>
            Preencha as informacoes basicas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Titulo *</Label>
            <Input
              id="title"
              placeholder="Ex: Reuniao semanal de alinhamento"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Data e Hora *</Label>
            <Input
              id="date"
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          {/* Project */}
          <div className="space-y-2">
            <Label>Projeto (opcional)</Label>
            <Select
              value={projectId}
              onValueChange={setProjectId}
              disabled={isSubmitting}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione um projeto" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name}
                  </SelectItem>
                ))}
                {projects.length === 0 && (
                  <SelectItem value="_none" disabled>
                    Nenhum projeto criado
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Input method tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upload" className="gap-2">
            <FileAudio className="h-4 w-4" />
            Enviar Audio/Video
          </TabsTrigger>
          <TabsTrigger value="text" className="gap-2">
            <FileText className="h-4 w-4" />
            Colar Transcricao
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Audio/Video Upload */}
        <TabsContent value="upload">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Gravacao da Reuniao</CardTitle>
              <CardDescription>
                Envie o audio ou video para transcricao automatica via Whisper
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {audioFile ? (
                <div className="flex items-center gap-3 rounded-lg border bg-muted/50 p-4">
                  <FileAudio className="h-8 w-8 text-primary" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium">
                      {audioFile.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(audioFile.size)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Remover arquivo"
                    onClick={() => setAudioFile(null)}
                    disabled={isSubmitting}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed py-10 transition-colors ${
                    isDragging
                      ? "border-primary bg-primary/5"
                      : "border-muted-foreground/25 hover:border-primary/50"
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="mb-3 h-10 w-10 text-muted-foreground/50" />
                  <p className="text-sm font-medium">
                    Arraste o arquivo aqui ou clique para selecionar
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    MP3, M4A, WAV, WEBM, MP4, MOV (max 100MB)
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".mp3,.m4a,.wav,.webm,.ogg,.mp4,.mov,audio/*,video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              )}

              <Button
                className="w-full"
                size="lg"
                onClick={handleSubmitAudio}
                disabled={isSubmitting || !title.trim() || !audioFile}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processando transcricao...
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    Enviar e Transcrever
                  </>
                )}
              </Button>

              {isSubmitting && activeTab === "upload" && (
                <p className="text-center text-xs text-muted-foreground">
                  Isso pode levar alguns minutos dependendo do tamanho do arquivo.
                  Nao feche esta pagina.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 2: Paste Transcription */}
        <TabsContent value="text">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Transcricao da Reuniao</CardTitle>
              <CardDescription>
                Cole a transcricao do Google Meet, Zoom ou qualquer outra fonte.
                A IA vai extrair as tarefas diretamente.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Cole aqui a transcricao completa da reuniao..."
                value={transcriptionText}
                onChange={(e) => setTranscriptionText(e.target.value)}
                disabled={isSubmitting}
                rows={12}
                className="resize-y"
              />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {transcriptionText.length > 0
                    ? `${transcriptionText.split(/\s+/).filter(Boolean).length} palavras`
                    : "Nenhum texto"}
                </span>
                <span>
                  Ao salvar, voce sera redirecionado para extrair tarefas com IA
                </span>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={handleSubmitTranscription}
                disabled={
                  isSubmitting || !title.trim() || !transcriptionText.trim()
                }
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Salvando...
                  </>
                ) : (
                  <>
                    <FileText className="mr-2 h-4 w-4" />
                    Salvar e Extrair Tarefas
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
