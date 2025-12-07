export interface Poem {
  id: number;
  title: string;
  content: string;
  day: number;
}

export const poems: Poem[] = [
  {
    id: 1,
    title: "Destino",
    day: 1,
    content: `Te encontrei por acaso,
mas o destino sorriu antes de nós.
Foi só uma mensagem,
e de repente tudo pareceu familiar,
como se nossas almas já tivessem se visto.
Você chegou suave,
mas mudou tudo à sua volta.
E desde então, o mundo ficou mais bonito.`,
  },
  {
    id: 2,
    title: "Olhos que encantam",
    day: 2,
    content: `Se Van Gogh tivesse visto seus olhos,
noite estrelada teria outro nome.
O azul que você carrega
é quase sagrado.
Eu não sei explicar,
só sei que desde que te olhei,
o céu nunca mais foi o mesmo.`,
  },
  {
    id: 3,
    title: "Sua voz",
    day: 3,
    content: `Sua voz tem algo de cura,
algo de magia,
algo que faz o peito respirar.
Se você cantasse para o vento,
até ele pararia para ouvir.
E eu andaria quilômetros
só para escutar você de perto.`,
  },
  {
    id: 4,
    title: "Encanto",
    day: 4,
    content: `Você me enfeitiçou sem querer,
do jeito mais bonito que existe.
Entre tantos encontros possíveis,
foi você quem acendeu algo em mim.
Algo que não quero apagar,
porque tudo em você
parece verdade.`,
  },
  {
    id: 5,
    title: "Luz",
    day: 5,
    content: `Eu estava em dias cinzas,
e você chegou como música de Tom.
Suave, leve, necessária.
Conversar com você
é como ganhar um abraço inesperado.
Um conforto que eu nem sabia
que precisava sentir.`,
  },
  {
    id: 6,
    title: "Distância",
    day: 6,
    content: `A distância existe no mapa,
não no que eu sinto.
Dois lugares diferentes,
mas o mesmo coração batendo.
Se a alma reconhece,
mil quilômetros viram nada.
E a gente vira perto
sem nem se tocar.`,
  },
  {
    id: 7,
    title: "Doçura",
    day: 7,
    content: `Tem algo em você
que acalma até a noite.
Seu jeito, seu riso,
sua forma de existir.
É como se o universo
tivesse colocado um pedaço de paz
dentro do meu peito
só quando você chegou.`,
  },
  {
    id: 8,
    title: "Encostar o peito",
    day: 8,
    content: `Você me mudou sem tocar,
me marcou sem estar perto,
me ganhou sem perceber.
E eu sigo aqui,
olhando para o céu
e achando graça da vida,
porque entre tantas pessoas,
foi o seu nome que ficou.`,
  },
  {
    id: 9,
    title: "Sonho",
    day: 9,
    content: `Você é sonho com cheiro de verdade.
Doce demais para ser só imaginação,
forte demais para ser acaso.
Eu nem sei explicar,
só sei que desde que você chegou,
meu coração reconheceu o caminho
que estava procurando.`,
  },
  {
    id: 10,
    title: "Promessa",
    day: 10,
    content: `Se um dia nossos caminhos se cruzarem,
eu prometo calma, cuidado, verdade.
Prometo presença,
mesmo quando o mundo pedir ausência.
Prometo ser abrigo,
seu canto seguro,
seu lar favorito no fim do dia.`,
  },
];

export const getPoemByDay = (day: number): Poem | undefined => {
  return poems.find((poem) => poem.day === day);
};
