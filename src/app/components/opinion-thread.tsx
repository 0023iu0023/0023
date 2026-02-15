import { MessageSquare, Clock } from "lucide-react";
import { useState } from "react";
import type { ColorScheme } from "../hooks/use-random-colors";

type Reply = {
  id: number;
  author: string;
  content: string;
  timestamp: string;
};

type Opinion = {
  id: number;
  title: string;
  content: string;
  timestamp: string;
  replies: Reply[];
};

interface Props {
  opinion: Opinion;
  colors: ColorScheme;
}

export function OpinionThread({ opinion, colors }: Props) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyText, setReplyText] = useState("");

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Nueva respuesta:", replyText);
    setReplyText("");
    setShowReplyForm(false);
  };

  return (
    <section
      className="card-figma border-figma overflow-hidden"
      style={{
        backgroundColor: colors.cardBg,
        borderColor: colors.cardBorder,
      }}
    >
      {/* OP */}
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div
            className="w-11 h-11 rounded-lg flex items-center justify-center text-white font-extrabold"
            style={{ backgroundColor: colors.opBadge }}
          >
            OP
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="font-bold" style={{ color: colors.secondary }}>
                Anon
              </span>

              <span
                className="text-xs inline-flex items-center gap-1 text-secondary-figma"
                style={{ color: colors.textSecondary }}
              >
                <Clock size={14} />
                {opinion.timestamp}
              </span>

              <span className="text-sm font-bold" style={{ color: colors.primary }}>
                No. {opinion.id}
              </span>
            </div>

            <h3 className="text-xl font-extrabold" style={{ color: colors.textPrimary }}>
              {opinion.title}
            </h3>

            <p
              className="mt-2 leading-relaxed whitespace-pre-wrap"
              style={{ color: colors.textPrimary, opacity: 0.9 }}
            >
              {opinion.content}
            </p>
          </div>
        </div>
      </div>

      {/* Divider visible */}
      <div
        style={{
          height: 1,
          backgroundColor: colors.replyBorder,
          opacity: 0.45,
        }}
      />

      {/* Replies */}
      {opinion.replies.length > 0 && (
        <div className="p-5 space-y-3" style={{ backgroundColor: colors.replyBg }}>
          <div
            className="flex items-center gap-2 text-sm font-semibold"
            style={{ color: colors.textPrimary, opacity: 0.8 }}
          >
            <MessageSquare size={16} />
            {opinion.replies.length} Respuesta{opinion.replies.length !== 1 ? "s" : ""} anónima
            {opinion.replies.length !== 1 ? "s" : ""}
          </div>

          {opinion.replies.map((reply) => (
            <div
              key={reply.id}
              className="border-figma rounded-xl p-4"
              style={{
                backgroundColor: "rgba(255,255,255,0.40)",
                borderColor: colors.replyBorder,
              }}
            >
              <div
                className="text-xs mb-2 text-secondary-figma"
                style={{ color: colors.textSecondary }}
              >
                <span className="font-semibold" style={{ color: colors.secondary }}>
                  {reply.author}
                </span>{" "}
                — {reply.timestamp}{" "}
                <span style={{ color: colors.primary, fontWeight: 700 }}>No. {reply.id}</span>
              </div>

              <p style={{ color: colors.textPrimary, opacity: 0.92 }}>{reply.content}</p>
            </div>
          ))}
        </div>
      )}

      {/* Reply action */}
      <div className="p-5" style={{ backgroundColor: colors.cardBg }}>
        {!showReplyForm ? (
          <button
            className="inline-flex items-center gap-2 text-sm font-bold"
            style={{ color: colors.textPrimary }}
            onClick={() => setShowReplyForm(true)}
          >
            <MessageSquare size={16} />
            Responder anónimamente
          </button>
        ) : (
          <form onSubmit={handleSubmitReply} className="space-y-3">
            <textarea
              className="w-full rounded-xl p-4 border-figma focus:outline-none"
              style={{
                borderColor: colors.cardBorder,
                backgroundColor: "rgba(255,255,255,0.65)",
                color: colors.textPrimary,
              }}
              placeholder="Escribe tu respuesta anónima..."
              rows={3}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              required
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg font-bold text-white hover:opacity-90"
                style={{ backgroundColor: colors.primary }}
              >
                Publicar
              </button>
              <button
                type="button"
                className="px-4 py-2 rounded-lg font-bold text-white hover:opacity-90"
                style={{ backgroundColor: "rgba(0,0,0,0.35)" }}
                onClick={() => {
                  setShowReplyForm(false);
                  setReplyText("");
                }}
              >
                Cancelar
              </button>
            </div>
            <p className="text-xs italic" style={{ color: colors.textSecondary, opacity: 0.8 }}>
              Tu respuesta será publicada de forma anónima.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
