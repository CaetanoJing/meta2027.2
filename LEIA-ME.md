# Meta 2027 — PWA

Aplicativo de controle de economia pessoal. Não realiza transações bancárias.

## Publicação no GitHub Pages
1. Crie um repositório público no GitHub com o nome `meta2027`.
2. Envie o **conteúdo** desta pasta (não a pasta inteira) para a raiz do repositório, mantendo a pasta `icons`. O arquivo `index.html` deve ficar na raiz. Inclua `.nojekyll` se possível.
3. Abra Settings > Pages. Em Source, selecione Deploy from a branch. Em Branch, escolha `main` e `/(root)`, e clique em Save.
4. Depois que o GitHub informar que a publicação foi concluída, copie o endereço em Settings > Pages. O formato normalmente é `https://SEU-USUARIO.github.io/meta2027/`.
5. Abra esse endereço HTTPS no telefone. Aguarde o carregamento inicial. Use Ajustes > Instalar no smartphone ou o menu do navegador. No Android, use o Chrome; no iPhone, use o Safari e Compartilhar > Adicionar à Tela de Início.

## Dados e privacidade
Cada navegador/perfil e origem tem seus próprios dados. Não há login, sincronização, servidor de dados ou integração com banco. O site e o código são públicos; não publique seus arquivos de backup. Guarde os backups JSON em local seguro e importe-os no novo dispositivo. Restaurar um backup substitui todos os registros locais. Apagar dados do navegador pode apagar os depósitos. O aplicativo precisa ser aberto online ao menos uma vez para que o service worker possa preparar o cache offline. A instalação e o modo offline dependem do navegador.

## Atualizações
Quando alterar arquivos do app, incremente o identificador CACHE em sw.js (ex.: meta2027-v2) para renovar os arquivos offline. Não altere a URL publicada se quiser preservar os registros existentes. Exporte backup antes de mudanças.

## Meta de R$ 10 mil
São 140 depósitos, com valores de R$ 1 a R$ 141, exceto R$ 11. A soma é exatamente R$ 10.000. A ordem é livre. As demais metas usam o mesmo cálculo, com valores inteiros entre R$ 100 e R$ 100.000.

## Versão 2 — Meu perfil
Toque no avatar da tela inicial ou em Ajustes > Meu perfil. Escolha nome, apresentação do personagem (masculino, feminino ou neutro), estilo, cabelo, pele, roupas, acessórios, barba e expressão. A apresentação aplica uma combinação inicial; todas as opções continuam livres. Escolha uma das oito paletas ou uma cor personalizada e combine com o modo claro/escuro. A cor selecionada é usada como base para os tons da interface e ajustada para legibilidade. Salve para aplicar ao app inteiro. O gerador de avatares SVG é local, original e não necessita de conexão nem de serviços externos. Referências consultadas: https://github.com/dicebear/dicebear e https://github.com/HB0N0/AvataaarsJs (não incorporadas).

Os registros e backups da versão 1 continuam compatíveis. Se você já publicou a versão 1, substitua todos os arquivos na mesma raiz e mantenha o mesmo endereço. Faça um backup antes da atualização. A aparência e o avatar também passam a fazer parte dos backups.

## Versão 2.1 — Instalação
Exporte o backup antes de atualizar. Publique todos os arquivos no mesmo endereço. Abra o site HTTPS diretamente no Chrome, fora do modo anônimo; recarregue após a publicação. Em Ajustes > Diagnóstico de instalação, verifique manifesto, ícones e Service Worker. O botão no topo aparece quando o navegador oferece o evento de instalação. Não limpe os dados do site. O HTML avulso não é instalável. A instalação WebAPK depende do Chrome, aparelho e serviços do Google Play.
