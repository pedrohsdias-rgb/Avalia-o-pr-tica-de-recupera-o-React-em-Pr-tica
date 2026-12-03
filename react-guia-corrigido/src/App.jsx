import { useState } from "react";
import Header from "./componentes/Header";
import CardConceito from "./componentes/CardConceito";
import ListaDuvidas from "./componentes/ListaDuvidas";
import "./App.css";

const conceitos = [
  {
    id: 1,
    titulo: "Git e GitHub",
    explicacao:
      "Git é o sistema de controle de versão que roda no seu computador (repositório local) e guarda o histórico do projeto. GitHub é o serviço online (repositório remoto) onde esse histórico fica armazenado e pode ser compartilhado. Commit é um registro das alterações com uma mensagem, push envia os commits locais para o GitHub e branch é uma linha paralela de desenvolvimento, usada para trabalhar sem mexer na main.",
    exemplo:
      "Criar a branch desenvolvimento com git switch -c desenvolvimento, fazer commits nela e, no final, juntar tudo na main com git merge.",
    erro: "Achar que Git e GitHub são a mesma coisa, ou rodar git push sem ter feito commit antes.",
    correcao:
      "Git versiona o código no seu computador; o GitHub só recebe o que você envia. Use git add, depois git commit e só então git push.",
  },
  {
    id: 2,
    titulo: "Node.js e npm",
    explicacao:
      "Node.js é um ambiente de execução que permite rodar JavaScript fora do navegador, como no terminal. npm é o gerenciador de pacotes que acompanha o Node: ele baixa bibliotecas, registra as dependências no package.json e controla as versões usadas.",
    exemplo:
      "Rodar npm install para baixar as dependências do projeto e npm run dev para iniciar o servidor de desenvolvimento do Vite.",
    erro: "Rodar npm run dev sem ter feito npm install antes.",
    correcao:
      "O npm install instala as dependências declaradas no package.json; só depois o npm run dev consegue iniciar o projeto.",
  },
  {
    id: 3,
    titulo: "React e JSX",
    explicacao:
      "React é uma biblioteca JavaScript para construir interfaces a partir de componentes. JSX é a sintaxe que deixa escrever marcações parecidas com HTML dentro do JavaScript, e que o build transforma em chamadas do React.",
    exemplo:
      "Escrever <h1>Olá, {nome}</h1> dentro de um componente, usando chaves para inserir uma variável JavaScript.",
    erro: "Usar class em vez de className, ou retornar dois elementos vizinhos sem um pai.",
    correcao:
      "No JSX use className e envolva os elementos em um único pai (uma div ou um fragmento <>...</>).",
  },
  {
    id: 4,
    titulo: "Componentes e props",
    explicacao:
      "Componente é uma função que retorna JSX e pode ser reutilizada. O nome começa sempre com letra maiúscula. Props são as informações que o componente pai envia para o filho, e o filho apenas lê esses valores.",
    exemplo:
      "Enviar titulo e explicacao para o CardConceito e reutilizá-lo para exibir oito cards diferentes.",
    erro: "Nomear o componente com letra minúscula (cardConceito) ou esquecer de usar uma prop recebida.",
    correcao:
      "Use inicial maiúscula (CardConceito), pois o React trata minúsculas como tags HTML, e exiba cada prop no JSX, como {titulo}.",
  },
  {
    id: 5,
    titulo: "Estado e Hooks",
    explicacao:
      "Estado é a memória do componente. O useState devolve o valor atual e uma função para alterá-lo; quando ela é chamada, o React renderiza a tela de novo, de forma declarativa. Quando o novo valor depende do anterior, use a forma funcional do setter. Hooks só podem ser chamados no topo do componente, nunca dentro de if ou de laços.",
    exemplo:
      "Guardar a lista de cards revisados com useState([]) e mostrar o total na tela.",
    erro: "Mudar uma variável comum, ou chamar o useState dentro de um if.",
    correcao:
      "Atualize sempre pelo setter, como setRevisados((anterior) => ...), e declare todos os Hooks no início do componente.",
  },
  {
    id: 6,
    titulo: "Eventos e validação",
    explicacao:
      "Eventos como onClick e onChange respondem às ações do usuário. Neles você passa a referência de uma função, que o React executa no momento do evento. Para validar texto, trim() remove os espaços do início e do fim, permitindo detectar entradas vazias.",
    exemplo:
      "Impedir que uma dúvida digitada apenas com espaços seja adicionada à lista.",
    erro: "Escrever onClick={minhaFuncao()}, que executa a função na hora em que a tela é desenhada.",
    correcao:
      "Passe a função sem chamá-la, onClick={minhaFuncao}, ou use onClick={() => minhaFuncao(id)} quando precisar de argumento.",
  },
  {
    id: 7,
    titulo: "Listas e imutabilidade",
    explicacao:
      "O map() percorre um array e devolve um elemento para cada item. Cada elemento precisa de uma key estável e única, como o id. Imutabilidade significa não alterar o estado diretamente: cria-se um novo array para o React perceber a mudança.",
    exemplo:
      "Adicionar uma dúvida com setDuvidas((anterior) => [...anterior, nova]).",
    erro: "Usar push() no array do estado, ou deixar os itens da lista sem key.",
    correcao:
      "Crie um novo array com spread ou filter e use key={item.id}, em vez do índice ou de valores aleatórios.",
  },
  {
    id: 8,
    titulo: "Arquitetura web",
    explicacao:
      "Frontend é a parte que o usuário vê e usa no navegador; backend é o servidor que cuida das regras e dos dados. API é o contrato pelo qual esses sistemas se comunicam. localStorage guarda dados no navegador, mesmo após fechar a página. SPA é uma aplicação de uma única página que troca o conteúdo sem recarregar; PWA é uma aplicação web que pode ser instalada e funcionar offline.",
    exemplo:
      "Este guia é um frontend SPA em React; para salvar as dúvidas após recarregar, poderíamos usar o localStorage.",
  },
];

function App() {
  const [revisados, setRevisados] = useState([]);

  function alternarRevisao(id) {
    setRevisados((anterior) =>
      anterior.includes(id)
        ? anterior.filter((item) => item !== id)
        : [...anterior, id]
    );
  }

  return (
    <>
      <Header />

      <main className="container">
        <section className="apresentacao">
          <h2>Guia de revisão para quem está começando</h2>
          <p>
            Seu guia interativo para aprender programação e revisar os
            conteúdos do SENAI.
          </p>

          <p className="progresso">
            Progresso: {revisados.length}/{conceitos.length} conteúdos
            revisados
          </p>
        </section>

        <section id="conteudos">
          <h2>Guia de estudos</h2>

          <div className="grade">
            {conceitos.map((conceito) => (
              <CardConceito
                key={conceito.id}
                id={conceito.id}
                titulo={conceito.titulo}
                explicacao={conceito.explicacao}
                exemplo={conceito.exemplo}
                erro={conceito.erro}
                correcao={conceito.correcao}
                revisado={revisados.includes(conceito.id)}
                alternarRevisao={alternarRevisao}
              />
            ))}
          </div>
        </section>

        <ListaDuvidas />
      </main>

      <footer>
        <p>React em Prática • SENAI Santa Catarina</p>
      </footer>
    </>
  );
}

export default App;
