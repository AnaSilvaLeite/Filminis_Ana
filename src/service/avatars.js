
import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";
import avatar4 from "../assets/avatar4.png";
import avatar5 from "../assets/avatar5.png";
import avatar6 from "../assets/avatar6.png";
import avatar7 from "../assets/avatar7.png";
import avatar8 from "../assets/avatar8.png";
import avatar9 from "../assets/avatar9.png";

export const AVATARS = [
  { nome: "Avatar 1", arquivo: "avatar1.png", imagem: avatar1 },
  { nome: "Avatar 2", arquivo: "avatar2.png", imagem: avatar2 },
  { nome: "Avatar 3", arquivo: "avatar3.png", imagem: avatar3 },
  { nome: "Avatar 4", arquivo: "avatar4.png", imagem: avatar4 },
  { nome: "Avatar 5", arquivo: "avatar5.png", imagem: avatar5 },
  { nome: "Avatar 6", arquivo: "avatar6.png", imagem: avatar6 },
  { nome: "Avatar 7", arquivo: "avatar7.png", imagem: avatar7 },
  { nome: "Avatar 8", arquivo: "avatar8.png", imagem: avatar8 },
  { nome: "Avatar 9", arquivo: "avatar9.png", imagem: avatar9 },
];

export function getAvatarSrc(foto) {
  const nomeArquivo = foto?.split("/").pop();

  return (
    AVATARS.find((avatar) => avatar.arquivo === nomeArquivo)?.imagem ||
    AVATARS[0].imagem
  );
}
