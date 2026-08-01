import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, MailOpen, Trash2, RefreshCw } from "lucide-react";
import { messagesService } from "../../services/messagesService";
import { Skeleton } from "../../components/ui/Skeleton";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import toast from "react-hot-toast";

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await messagesService.getAll();
      setMessages(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSelect = async (msg) => {
    setSelected(msg);
    if (!msg.read) {
      await messagesService.markAsRead(msg.id);
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, read: true } : m)),
      );
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Excluir esta mensagem?")) return;
    await messagesService.delete(id);
    toast.success("Mensagem excluída");
    if (selected?.id === id) setSelected(null);
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Mensagens</h1>
          <p className="text-white/40 text-sm mt-0.5">
            {messages.filter((m) => !m.read).length} não lidas
          </p>
        </div>
        <button
          onClick={load}
          className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="grid md:grid-cols-5 gap-4 min-h-[500px]">
        {/* Message list */}
        <div className="md:col-span-2 glass-card rounded-2xl overflow-hidden">
          {loading ? (
            <div className="p-4 space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : messages.length === 0 ? (
            <div className="flex items-center justify-center h-48 text-white/30">
              <div className="text-center">
                <Mail className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Nenhuma mensagem</p>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-white/3">
              {messages.map((msg) => (
                <button
                  key={msg.id}
                  onClick={() => handleSelect(msg)}
                  className={`w-full text-left p-4 transition-colors ${
                    selected?.id === msg.id
                      ? "bg-indigo-500/10"
                      : "hover:bg-white/3"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${msg.read ? "bg-white/15" : "bg-indigo-400"}`}
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${msg.read ? "text-white/60" : "text-white"}`}
                      >
                        {msg.name}
                      </p>
                      <p className="text-xs text-white/30 truncate mt-0.5">
                        {msg.message}
                      </p>
                      <p className="text-xs text-white/20 mt-1">
                        {format(new Date(msg.created_at), "d MMM, HH:mm", {
                          locale: ptBR,
                        })}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Message detail */}
        <div className="md:col-span-3 glass-card rounded-2xl p-6">
          {!selected ? (
            <div className="h-full flex items-center justify-center text-white/20">
              <div className="text-center">
                <MailOpen className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Selecione uma mensagem</p>
              </div>
            </div>
          ) : (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {selected.name}
                  </h3>
                  <a
                    href={`mailto:${selected.email}`}
                    className="text-sm text-indigo-400 hover:text-indigo-300"
                  >
                    {selected.email}
                  </a>
                  <p className="text-xs text-white/30 mt-1">
                    {format(
                      new Date(selected.created_at),
                      "d 'de' MMMM 'de' yyyy 'às' HH:mm",
                      { locale: ptBR },
                    )}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(selected.id)}
                  className="p-2 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="border-t border-white/5 pt-5">
                <p className="text-white/70 leading-relaxed whitespace-pre-line text-sm">
                  {selected.message}
                </p>
              </div>

              <a
                href={`mailto:${selected.email}?subject=Re: Mensagem do Portfólio`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/25 transition-all text-sm"
              >
                <Mail className="w-4 h-4" /> Responder por Email
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
