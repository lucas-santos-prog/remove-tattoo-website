export type PageNavLinkType = {
    id: number;
    label: string;
    path: string;
}

export const PageNavLinkList: PageNavLinkType[] = [
    {
        id: 1,
        label: "início",
        path: "/"
    },
    {
        id: 2,
        label: "sobre nós",
        path: "/sobre"
    },
    {
        id: 3,
        label: "serviços",
        path: "/servicos"
    },
]