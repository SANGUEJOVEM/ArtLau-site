# CLAUDE.md - Regras de Design e Arquitetura (ArtLauriano)

## Contexto do Projeto
Plataforma de cursos/aulas em modelo de acesso vitalício por pagamento único (valor fixo).
- **Professor/Especialista:** Thiago Lauriano
- **Marca/Empresa:** ArtLauriano
- **Objetivo:** Converter visitantes em alunos transmitindo autoridade, clareza e confiança real — estética editorial, autoral, limpa e humana.

## Lista Negra (PROIBIDO USAR)
- Gradientes roxos, índigo, azul-neon ou rosa em fundos, textos ou botões.
- Efeitos de brilho (glow), blur colorido, orbes flutuantes ou glassmorphism.
- Badges em formato de pílula com bolinha colorida acima do título principal.
- Emojis ou ícones decorativos genéricos (foguete, estrela, sparkle).
- Grid de 3 cards idênticos lado a lado.
- Sombras exageradas (`shadow-lg`) e bordas `rounded-full` em botões.
- Fontes padrão de IA: Inter, Roboto, Arial ou Geist.
- Prova social falsa (avatares gerados, 5 estrelas fictícias, logos inventados).

## Sistema Visual
- **Paleta:** fundo `#FAF9F6` (off-white quente), texto principal `#1A1A1A`, texto secundário `#555555`, linhas divisórias `#E5E5E0` (1px), cor de destaque `#1F4E3D` (apenas no botão principal e links).
- **Tipografia:** `Newsreader` nos títulos e `DM Sans` no corpo do texto (via Google Fonts).
- **Layout:** alinhamento à esquerda, bastante espaço em branco, botões sólidos com `rounded-md`, listas verticais ou layouts assimétricos em vez de cards iguais.