import { Award, Heart, LucideProps, Target, Users } from "lucide-react"
import { ForwardRefExoticComponent, RefAttributes } from "react";

export type MissionVisionAndValuesType = {
    icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
    title: string;
    description: string;
}

export const MissionaVisionAndValuesList = [
     {
        icon: Target,
        title: "Missão",
        description: "Proporcionar resultados excepcionais com segurança e profissionalismo",
    },
    {
        icon: Heart,
        title: "Valores",
        description: "Ética, transparência e cuidado com cada paciente",
    },
    {
        icon: Award,
        title: "Excelência",
        description: "Compromisso constante com qualidade e inovação",
    },
    {
        icon: Users,
        title: "Equipe",
        description: "Profissionais altamente capacitados e especializados",
    },
]

export type OurTecnologiesType = {
    title: string;
    description: string;
}

export const OurTecnologiesList = [
    {
        title: "Laser Q-Switched",
        description: "Tecnologia de ponta para remoção precisa e eficiente",
    },
    {
        title: "Picosegundos",
        description: "Pulsos ultra-rápidos para melhores resultados em menos sessões",
    },
    {
        title: "Resfriamento",
        description: "Sistema de resfriamento para maior conforto durante o procedimento",
    },
]