import {
  useEffect,
  useId,
  useState,
  type ReactElement,
  type ReactNode,
  type SubmitEvent,
} from "react";

import { WhatsAppIcon } from "@/components/site/icons";
import { getWhatsAppUrl } from "@/components/site/links";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SERVICES = [
  "Torneiras e metais sanitários",
  "Louças sanitárias",
  "Chuveiros e duchas",
  "Banheiras de imersão",
  "Purificadores de água",
  "Osmose reversa",
  "Máquinas de lavar",
  "Cooktop e fogão a gás",
  "Triturador de alimentos",
  "Outros",
];

function WhatsAppForm({ onSend }: { onSend: () => void }) {
  const id = useId();
  const [service, setService] = useState("");
  const isOtherService = service === "Outros";

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const location = String(fields.get("location") ?? "").trim();
    const requestedService = isOtherService
      ? String(fields.get("otherService") ?? "").trim()
      : service;
    if (!name || !location || !requestedService) return;

    const url = getWhatsAppUrl({ name, location, service: requestedService });
    window.open(url, "_blank", "noopener,noreferrer");
    onSend();
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-name`}>Nome</Label>
        <Input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="name"
          required
          pattern=".*\S.*"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-location`}>Localização ou bairro</Label>
        <Input id={`${id}-location`} name="location" type="text" required pattern=".*\S.*" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-service`}>Serviço desejado</Label>
        <Select name="service" required onValueChange={setService}>
          <SelectTrigger id={`${id}-service`}>
            <SelectValue placeholder="Selecione um serviço" />
          </SelectTrigger>
          <SelectContent className="[&_[data-radix-select-viewport]]:h-auto">
            {SERVICES.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {isOtherService && (
        <div className="grid gap-2">
          <Label htmlFor={`${id}-other-service`}>Qual serviço você precisa?</Label>
          <Input
            id={`${id}-other-service`}
            name="otherService"
            type="text"
            required
            pattern=".*\S.*"
          />
        </div>
      )}
      <Button
        type="submit"
        className="mt-2 h-12 rounded-full bg-lime px-6 font-bold text-lime-foreground hover:bg-lime/90"
      >
        <WhatsAppIcon />
        Continuar no WhatsApp
      </Button>
    </form>
  );
}

export function WhatsAppDialogTrigger({ children }: { children: ReactElement }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh_-_2rem)] w-11/12 overflow-y-auto rounded-lg">
        <DialogHeader>
          <DialogTitle>Pedir estimativa</DialogTitle>
          <DialogDescription>
            Preencha os dados para iniciar a conversa com o Leandro.
          </DialogDescription>
        </DialogHeader>
        <WhatsAppForm onSend={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

export function WhatsAppButton({
  children,
  size = "md",
  className = "",
  onClick,
}: {
  children: ReactNode;
  size?: "md" | "lg";
  className?: string;
  onClick?: () => void;
}) {
  const sizes = size === "lg" ? "h-14 px-8 text-base" : "h-12 px-6 text-sm";

  return (
    <WhatsAppDialogTrigger>
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-lime font-bold text-lime-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 ${sizes} ${className}`}
      >
        <WhatsAppIcon className="size-5 shrink-0" />
        {children}
      </button>
    </WhatsAppDialogTrigger>
  );
}

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!(entry?.isIntersecting ?? true)),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <WhatsAppDialogTrigger>
      <button
        type="button"
        aria-label="Pedir estimativa no WhatsApp"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
        className={`fixed right-5 z-50 flex h-14 cursor-pointer items-center gap-2 rounded-full bg-lime px-5 font-bold text-lime-foreground shadow-lg transition-all duration-300 md:w-14 md:justify-center md:px-0 ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <WhatsAppIcon className="size-6 shrink-0" />
        <span className="md:hidden">Pedir estimativa</span>
      </button>
    </WhatsAppDialogTrigger>
  );
}
