import { CheckCircle, Clock, LucideProps, Shield, Star } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";

export type ourCaracteristicType = {
    icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
    title: string;
    description: string;
}

export const ourCaracteristicsList = [
  {
    icon: Shield,
    title: "Segurança",
    description: "Protocolos rigorosos e equipamentos certificados",
  },
  {
    icon: Star,
    title: "Resultados",
    description: "Alta taxa de sucesso na remoção completa",
  },
  {
    icon: Clock,
    title: "Agilidade",
    description: "Processo otimizado em menos sessões",
  },
  {
    icon: CheckCircle,
    title: "Especialização",
    description: "Equipe altamente qualificada e experiente",
  },
]