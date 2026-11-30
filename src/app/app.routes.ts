import { Routes } from "@angular/router";
import { MINERAIS } from "./dados/minerais.data";

export const routes: Routes = [
  {
    path: "",
    loadComponent: () => import("./pages/inicio/inicio").then((m) => m.Inicio),
  },
  {
    path: "catalogo",
    title: "Catálogo",
    loadComponent: () =>
      import("./pages/catalogo/catalogo").then((m) => m.Catalogo),
  },
  {
    path: "mineral/:id",
    // O título da aba é o nome do mineral
    title: (rota) =>
      MINERAIS.find((m) => m.id === Number(rota.paramMap.get("id")))?.nome ??
      "Mineral não encontrado",
    loadComponent: () =>
      import("./pages/mineral/mineral").then((m) => m.MineralPagina),
  },
  {
    path: "quiz",
    title: "Quiz: ciência ou papo?",
    loadComponent: () => import("./pages/quiz/quiz").then((m) => m.Quiz),
  },
  {
    path: "sobre",
    title: "Sobre",
    loadComponent: () => import("./pages/sobre/sobre").then((m) => m.Sobre),
  },
  {
    path: "**",
    title: "Página não encontrada",
    loadComponent: () =>
      import("./pages/nao-encontrada/nao-encontrada").then(
        (m) => m.NaoEncontrada,
      ),
  },
];
