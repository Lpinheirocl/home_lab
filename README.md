# 🏠 Home_Lab

Bem-vindo ao meu projeto **Home_Lab**!

Este projeto tem como objetivo montar e manter um servidor pessoal para experimentar novas tecnologias, testar aplicações e explorar softwares que possam facilitar meu dia a dia.

O Home_Lab também funciona como um ambiente de aprendizado, permitindo conhecer melhor ferramentas de infraestrutura, automação, containers e serviços self-hosted.

Na criação temos um dashboard onde monitoria e verifica todas as aplicações que temos dentro do servidor pessoal.

## 🎯 Home Lab Manager

O **Home Lab Manager** é o painel web deste servidor. Ele reúne informações do K3s e permite organizar aplicações em um só lugar. A interface Angular consulta a API FastAPI, que por sua vez conversa com o Kubernetes. O painel não substitui o K3s: as operações disponíveis são feitas por ações específicas da API.

### Telas do painel

#### Dashboard

É a página inicial e reúne um resumo do servidor e do cluster:
![Dashboard do Home Lab](./documentation/images/Dashboard.png)![Dashboard do Home Lab](./documentation/images/Dashboard1.png)

- **Telemetria do servidor:** apresenta uso de CPU e memória, discos, tráfego de rede e temperatura quando disponível. Os dados são atualizados a cada cinco minutos.
- **Histórico de métricas:** mostra gráficos de CPU e memória fornecidos pelo Prometheus, quando ele está configurado e possui dados.
- **Aplicações visíveis:** exibe os cadastros marcados para aparecer no Dashboard. Aplicações favoritas ficam no início da lista; quando há URL cadastrada, o card abre o serviço em outra aba.
- **Resumo do cluster:** informa conectividade, aplicações online ou degradadas e Pods em execução. Também lista o estado das aplicações e eventos recentes. Os dados são consultados aproximadamente a cada minuto.
- **Atualização em tempo real:** quando o WebSocket está disponível, exibe a contagem de Pods e métricas recebidas da API.

#### Aplicações

![Aplicações do Home Lab](./documentation/images/aplicaçoes.png)

Funciona como catálogo para cadastrar e organizar aplicações. O formulário aceita nome técnico, nome de exibição, descrição, imagem, categoria, namespace e URL de acesso. Também permite marcar uma aplicação como favorita e escolher se ela aparece no Dashboard.

Na lista, é possível editar ou remover um cadastro. Remover a aplicação do catálogo não apaga Deployment, Service ou outros recursos do Kubernetes. Para aplicações associadas a um namespace, a tela também oferece consulta de logs, solicitação de reinício e ajuste da quantidade de réplicas. Essas ações alteram o workload no cluster e pedem confirmação quando aplicável.

#### Pods

![pods do Home Lab](./documentation/images/pods.png)

Lista os Pods encontrados no cluster, com namespace, nó, estado, containers prontos e quantidade de reinícios. A lista é atualizada a cada 30 segundos. A legenda ajuda a interpretar estados como `Running`, `Pending`, `Succeeded` e `Failed`.

O botão **Logs** consulta os logs do Pod. **Reiniciar** solicita o reinício do Deployment que controla aquele Pod; a ação fica indisponível para Pods que não podem ser reiniciados por esse mecanismo, como Pods de Jobs.

#### Cluster

![Cluster do Home Lab](./documentation/images/cluster.png)

Permite consultar recursos Kubernetes em seções expansíveis:

- **Namespaces:** nomes e estados dos namespaces.
- **Deployments:** réplicas desejadas, prontas e disponíveis.
- **Services:** tipo, IP interno e portas.
- **Ingresses:** hosts e endereços publicados.
- **Métricas de Pods:** CPU e memória, se o Metrics Server fornecer esses dados.
- **Eventos:** atividade recente registrada pelo cluster.

As listas são atualizadas a cada minuto. Esta tela é de consulta; ações administrativas de workloads ficam nas telas Aplicações e Pods.

#### Descoberta

![Descoberta do Home Lab](./documentation/images/descoberta.png)

Consulta o Kubernetes em busca de aplicações ainda não cadastradas, usando principalmente Deployments e Services associados. Os resultados aparecem como candidatos para revisão. **Adicionar ao painel** cria o cadastro da aplicação e associa os recursos encontrados; a descoberta não cadastra tudo automaticamente.

### Tema e navegação

O menu lateral dá acesso às telas e inclui o botão **Modo noturno**, que alterna entre o tema claro e o escuro. A escolha fica salva no navegador utilizado.

### Acesso e dependências

O frontend é servido pelo Kubernetes e pode ser acessado pela porta `30000` do nó quando o Service `frontend` está configurado como `NodePort`. A API precisa estar disponível no backend e ter acesso ao cluster por meio da ServiceAccount e das permissões RBAC definidas para o projeto. Métricas históricas dependem do Prometheus; métricas individuais dos Pods dependem do Metrics Server.

Se os dados do cluster não aparecerem, verifique se os Pods do backend estão prontos, se a API está acessível a partir do frontend e se as permissões RBAC e os serviços de métricas necessários estão configurados.

## 🖥️ Hardware

| Componente | Especificação |
|---|---|
| Equipamento | Raspberry Pi 4 Model B |
| Memória RAM | 4 GB |
| Armazenamento principal | Cartão SD de 64 GB |
| Armazenamento adicional | SSD de 256 GB |

## ⚙️ Infraestrutura

- **Sistema operacional:** Ubuntu Server
- **Orquestração de containers:** K3s (Docker)
- **VPN:** Tailscale
- **AD Block:** Pi-Hole

## 📦 Aplicações

Aplicações instaladas ou utilizadas no Home_Lab:

- [Pi-hole](./infraestrutura/pi-hole/) — bloqueio de anúncios e gerenciamento de DNS.
- [Tailscale](./infraestrutura/tailscale/) — acesso remoto seguro à infraestrutura.
- [K3s](./infraestrutura/k3s/) — orquestração leve de containers Kubernetes.
- [nextcloud](./aplicacoes/nextcloud/)
- [transmission](./aplicacoes/transmission/)
- [navidrome](./aplicacoes/navidrome/)
- [metube](./aplicacoes/metube/)
- [jellyfins](./aplicacoes/jellyfins/)

## 🛠️ Aplicações Próprias

Espaço destinado aos projetos e aplicações desenvolvidos por mim para ampliar as funcionalidades do Home_Lab.
- [Home Lab Manager]()

## 🎯 Objetivos do Projeto

- Experimentar novas aplicações e tecnologias.
- Aprender sobre infraestrutura e administração de servidores.
- Hospedar serviços pessoais.
- Automatizar tarefas do dia a dia.
- Desenvolver aplicações próprias.
- Documentar instalações, configurações e experiências.

---

Este é um projeto pessoal e experimental, em constante evolução.


