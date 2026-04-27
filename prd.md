# PRD — Quiz Web sobre Claude Code
**Versão:** 1.0  
**Data:** 2026-04-26  
**Responsável:** jmodesto.adm@gmail.com

---

## 1. Visão Geral do Produto

### 1.1 Objetivo
Criar uma aplicação web interativa de quiz com perguntas Verdadeiro/Falso sobre o **Claude Code**, cobrindo desde conceitos de negócio para tomadores de decisão até funcionalidades técnicas avançadas para desenvolvedores.

### 1.2 Proposta de Valor
- Educar usuários sobre as capacidades reais do Claude Code
- Corrigir equívocos comuns sobre a ferramenta
- Fornecer aprendizado progressivo (negócio → intermediário → avançado)
- Experiência gamificada com pontuação, timer e feedback imediato

### 1.3 Público-Alvo
| Perfil | Nível | Descrição |
|--------|-------|-----------|
| Gestor / Tomador de Decisão | Iniciante | Quer entender o valor de negócio, licenciamento e casos de uso |
| Desenvolvedor iniciante | Intermediário | Usa o CLI mas quer aprofundar comandos, IDE e configurações |
| Desenvolvedor avançado | Avançado | Quer testar conhecimento em SDK, hooks, MCP e automação |

---

## 2. Funcionalidades

### 2.1 Fluxo Principal
1. **Tela de Boas-vindas** — logo, título, breve descrição e botão "Iniciar Quiz"
2. **Seleção de Nível** — Iniciante / Intermediário / Avançado (ou "Modo Completo" com todos)
3. **Tela de Quiz** — pergunta + botões Verdadeiro/Falso + timer + progresso
4. **Feedback Imediato** — após cada resposta: acertou/errou + explicação curta (2-3 linhas)
5. **Tela de Resultado Final** — pontuação, badge de nível, botão "Jogar Novamente"

### 2.2 Mecânicas de Jogo
- **Timer por pergunta:** 20 segundos (conta regressiva visual)
- **Pontuação base:** 10 pontos por acerto
- **Bônus de velocidade:** +5 pontos se respondido em menos de 8 segundos
- **Sem penalidade** por erro (usuário pode aprender sem punição)
- **Sequência de acertos (streak):** indicador visual de combo (3+, 5+, 10+ acertos seguidos)
- **Progresso:** barra de progresso no topo (ex.: "Pergunta 7/15")

### 2.3 Níveis e Quantidade de Perguntas
| Nível | Nº de Perguntas | Foco |
|-------|----------------|------|
| Iniciante | 10 | Negócio, plataformas, licenciamento, visão geral |
| Intermediário | 12 | CLI, IDE, permissões, CLAUDE.md, hooks básicos |
| Avançado | 13 | Agent SDK, MCP, worktrees, headless, orquestração |
| Modo Completo | 35 | Todos os níveis misturados com ordem progressiva |

### 2.4 Sistema de Badges / Conquistas
| Pontuação | Badge | Título |
|-----------|-------|--------|
| 0–40% | 🔰 Explorador | "Você está começando a jornada!" |
| 41–70% | ⚡ Praticante | "Bom domínio das funcionalidades!" |
| 71–89% | 🚀 Especialista | "Você domina o Claude Code!" |
| 90–100% | 🏆 Mestre Claude Code | "Conhecimento de elite!" |

---

## 3. Banco de Perguntas (Seed Inicial)

### Nível Iniciante

| # | Pergunta | Resposta | Explicação |
|---|---------|----------|-----------|
| 1 | Claude Code é uma ferramenta exclusiva para macOS. | **Falso** | Claude Code roda em Windows, macOS e Linux via CLI. |
| 2 | Para usar o Claude Code é necessário fazer login com uma conta Claude. | **Verdadeiro** | Autenticação obrigatória via conta claude.ai ou API key. |
| 3 | Claude Code possui integrações nativas com IDEs como VS Code e JetBrains. | **Verdadeiro** | Existem extensões oficiais para VS Code e JetBrains. |
| 4 | Todo o seu código é enviado automaticamente para os servidores da Anthropic ao usar o Claude Code. | **Falso** | O código fica local por padrão; apenas features de nuvem enviam dados. |
| 5 | Claude Code pode criar commits e pull requests via integração nativa com Git. | **Verdadeiro** | Suporte nativo a Git incluindo commits, PRs e gestão de branches. |
| 6 | O Claude Code só funciona como ferramenta de terminal, sem qualquer integração com IDEs. | **Falso** | Além do CLI, existem extensões para VS Code e JetBrains. |
| 7 | Contas Enterprise podem configurar políticas centralizadas para o Claude Code. | **Verdadeiro** | Admins podem implantar configurações gerenciadas pela organização. |
| 8 | O Claude Code requer uma licença adicional separada da assinatura do Claude.ai. | **Falso** | Está incluído nos planos Pro, Team e Enterprise sem custo adicional. |
| 9 | O Claude Code pode ser executado em modo web/nuvem, além do modo local. | **Verdadeiro** | claude.ai/code oferece execução em ambiente cloud da Anthropic. |
| 10 | O Claude Code é voltado apenas para desenvolvedores, sem valor para times de negócio. | **Falso** | Gestores e times de produto usam para análise, documentação e automação de processos. |

### Nível Intermediário

| # | Pergunta | Resposta | Explicação |
|---|---------|----------|-----------|
| 1 | O arquivo CLAUDE.md é carregado automaticamente pelo Claude Code para definir o contexto do projeto. | **Verdadeiro** | CLAUDE.md é lido automaticamente e guia o comportamento do Claude no projeto. |
| 2 | O modo de permissão "bypassPermissions" é recomendado para uso em produção. | **Falso** | Esse modo desativa confirmações de segurança e deve ser usado apenas em ambientes controlados. |
| 3 | O comando /compact reduz o histórico de conversa para economizar tokens no contexto. | **Verdadeiro** | /compact compacta mensagens antigas para manter o contexto dentro dos limites. |
| 4 | Hooks no Claude Code servem apenas para logging de ações. | **Falso** | Hooks podem bloquear ações, modificar inputs, aprovar tarefas automaticamente e muito mais. |
| 5 | O Claude Code suporta múltiplos perfis de configuração por projeto. | **Verdadeiro** | Configurações podem ser definidas em nível global, de projeto e por servidor MCP. |
| 6 | Servidores MCP são habilitados automaticamente sem configuração adicional. | **Falso** | MCPs precisam ser explicitamente configurados no settings.json do projeto ou global. |
| 7 | O Claude Code cria checkpoints automáticos do estado dos arquivos, permitindo desfazer mudanças. | **Verdadeiro** | O sistema de checkpoints permite reverter alterações feitas pelo Claude. |
| 8 | O slash command /review realiza uma revisão de código das mudanças atuais. | **Verdadeiro** | /review analisa as alterações pendentes e fornece feedback de qualidade. |
| 9 | Configurações do Claude Code não podem ser compartilhadas entre membros de uma equipe. | **Falso** | Settings de projeto no .claude/settings.json podem ser versionados e compartilhados via Git. |
| 10 | O modo headless do Claude Code permite execução não-interativa via scripts. | **Verdadeiro** | Flags como --headless permitem uso em pipelines de CI/CD e automações. |
| 11 | O Claude Code só consegue editar um arquivo por vez. | **Falso** | Claude Code pode editar múltiplos arquivos em paralelo dentro de uma mesma tarefa. |
| 12 | O contexto de memória do Claude Code é perdido ao fechar o terminal. | **Verdadeiro** | A memória de sessão não persiste; use CLAUDE.md ou o sistema auto-memory para persistência. |

### Nível Avançado

| # | Pergunta | Resposta | Explicação |
|---|---------|----------|-----------|
| 1 | O Agent SDK do Claude usa a mesma arquitetura de ferramentas e hooks do Claude Code CLI. | **Verdadeiro** | SDK e CLI compartilham a mesma base, permitindo portar agentes entre os dois. |
| 2 | Git worktrees no Claude Code permitem executar múltiplos agentes em paralelo em branches isolados. | **Verdadeiro** | Cada worktree cria um ambiente isolado para um agente Claude sem conflito de estado. |
| 3 | O Agent SDK está disponível apenas em Python. | **Falso** | O Agent SDK está disponível em TypeScript e Python. |
| 4 | Servidores MCP customizados só podem se comunicar via HTTP. | **Falso** | MCPs suportam transporte stdio e HTTP/SSE, permitindo diferentes arquiteturas. |
| 5 | Prompt caching no Agent SDK reduz custos em chamadas repetidas com contexto similar. | **Verdadeiro** | Cache de prompt armazena prefixos de contexto, reduzindo tokens cobrados em requisições subsequentes. |
| 6 | No modo headless, o Claude Code só aceita entrada via argumentos de linha de comando. | **Falso** | Aceita também entrada via stdin em formato JSON para integração com pipelines. |
| 7 | Subagentes no Claude Code são instâncias separadas com ferramentas e instruções próprias. | **Verdadeiro** | Claude pode delegar tarefas a subagentes especializados com escopo restrito de ferramentas. |
| 8 | A funcionalidade Remote Sessions permite iniciar uma tarefa em um ambiente e continuar em outro. | **Verdadeiro** | Remote Control e Teleport permitem transferir sessões entre ambientes. |
| 9 | Hooks do tipo HTTP permitem que sistemas externos aprovem ou bloqueiem ações do Claude. | **Verdadeiro** | Hooks HTTP enviam eventos para servidores externos que podem responder allow/block. |
| 10 | O Claude Code não suporta orquestração de múltiplos agentes em um único projeto. | **Falso** | A arquitetura suporta orquestração complexa com agente orquestrador e subagentes especializados. |
| 11 | Configurações gerenciadas pela organização (managed settings) podem sobrescrever settings de projeto. | **Verdadeiro** | Admins podem impor configurações que tomam precedência sobre configurações locais. |
| 12 | O Claude Code pode ser usado como uma biblioteca programática sem interface de usuário. | **Verdadeiro** | Via Agent SDK é possível criar agentes headless 100% programáticos. |
| 13 | O modelo usado pelo Claude Code não pode ser alterado pelo usuário. | **Falso** | O modelo pode ser configurado nas settings, incluindo escolha entre Opus, Sonnet e Haiku. |

---

## 4. Requisitos Técnicos

### 4.1 Stack Tecnológico
| Camada | Tecnologia | Justificativa |
|--------|-----------|---------------|
| Frontend | React 18 + TypeScript | Componentização, type safety, ecossistema maduro |
| Estilos | Tailwind CSS | Utility-first, responsivo, fácil de customizar |
| Build | Vite | Build ultrarrápido, HMR, config mínima |
| State | React Context + useReducer | Sem overhead de lib externa para esse escopo |
| Dados | JSON local (questions.ts) | Quiz estático, sem necessidade de backend |
| Deploy | Vercel / GitHub Pages | Deploy gratuito, zero configuração |

### 4.2 Estrutura de Arquivos
```
quiz-claude-code/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── WelcomeScreen.tsx
│   │   ├── LevelSelector.tsx
│   │   ├── QuestionCard.tsx
│   │   ├── Timer.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── FeedbackPanel.tsx
│   │   ├── ResultScreen.tsx
│   │   └── StreakIndicator.tsx
│   ├── data/
│   │   └── questions.ts       # Banco de perguntas tipado
│   ├── hooks/
│   │   ├── useQuiz.ts         # Lógica principal do quiz
│   │   └── useTimer.ts        # Timer por pergunta
│   ├── types/
│   │   └── quiz.ts            # Interfaces TypeScript
│   ├── utils/
│   │   └── scoring.ts         # Cálculo de pontuação e badges
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

### 4.3 Tipos TypeScript Principais
```typescript
type Difficulty = 'beginner' | 'intermediate' | 'advanced';

interface Question {
  id: string;
  text: string;
  answer: boolean;          // true = Verdadeiro, false = Falso
  explanation: string;
  difficulty: Difficulty;
  topic: string;            // ex: "permissions", "mcp", "git"
}

interface QuizState {
  mode: 'welcome' | 'level-select' | 'playing' | 'feedback' | 'result';
  selectedDifficulty: Difficulty | 'complete';
  questions: Question[];
  currentIndex: number;
  score: number;
  streak: number;
  answers: AnsweredQuestion[];
  timeLeft: number;
}
```

### 4.4 Design System
**Paleta de Cores (inspirada em Claude/Anthropic):**
```
Background:   #0f0f1a  (dark navy)
Surface:      #1a1a2e  (card background)
Primary:      #7c3aed  (violet - brand)
Accent:       #a78bfa  (light violet)
Correct:      #10b981  (green)
Wrong:        #ef4444  (red)
Text:         #f8fafc  (white)
Muted:        #94a3b8  (gray)
```

**Tipografia:**
- Font: Inter (Google Fonts)
- Heading: 700, 2xl–4xl
- Body: 400, base–lg
- Code/labels: JetBrains Mono (termos técnicos)

### 4.5 Responsividade
- Mobile-first (320px+)
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Cards de pergunta: full-width em mobile, max-w-2xl centrado em desktop
- Botões V/F: full-width em mobile, lado a lado em tablet+

---

## 5. Experiência do Usuário (UX)

### 5.1 Animações e Microinterações
- Entrada de pergunta: slide-in + fade (150ms)
- Feedback de acerto: flash verde + ícone ✓ animado
- Feedback de erro: shake + flash vermelho + ícone ✗
- Timer: barra de progresso circular que muda de cor (verde → amarelo → vermelho)
- Streak: badge pulsante quando combo ativado
- Resultado final: confetti ou partículas (se badge Mestre)

### 5.2 Acessibilidade
- Contraste WCAG AA mínimo
- `aria-label` em todos os botões interativos
- Suporte a navegação por teclado (Enter = confirmar, Espaço = selecionar)
- Indicador de foco visível

---

## 6. Critérios de Aceitação (Definition of Done)

### MVP (v1.0)
- [ ] Tela de boas-vindas com título e botão de início
- [ ] Seleção de nível funcional (Iniciante / Intermediário / Avançado / Completo)
- [ ] Timer de 20s por pergunta com esgotamento automático
- [ ] Feedback imediato com explicação após cada resposta
- [ ] Pontuação acumulativa com bônus de velocidade
- [ ] Indicador de streak visual
- [ ] Tela de resultado com badge e pontuação final
- [ ] Botão "Jogar Novamente" que reinicia o jogo
- [ ] Design responsivo mobile + desktop
- [ ] Todas as 35 perguntas implementadas e revisadas

### v1.1 (pós-MVP)
- [ ] Modo "Revisão" — ver todas as perguntas com respostas ao final
- [ ] Compartilhamento de resultado (texto para copiar/compartilhar)
- [ ] Modo escuro/claro
- [ ] Ranking local (localStorage) com top 5 pontuações
- [ ] Animação de confetti no resultado final

---

## 7. Métricas de Sucesso
- Conclusão de quiz: >70% dos usuários que iniciam terminam
- Tempo médio por sessão: 5–10 minutos
- Taxa de replay: >30% jogam mais de uma vez
- Score médio Intermediário: 60–75% (indicador de dificuldade calibrada)

---

## 8. Fora do Escopo (v1.0)
- Backend / banco de dados
- Autenticação de usuário
- Ranking online/global
- Perguntas de múltipla escolha
- Internacionalização (i18n) — versão inicial apenas em português

---

## 9. Referências e Fontes
- [Documentação oficial Claude Code](https://docs.anthropic.com/claude-code)
- [Claude Code SDK](https://docs.anthropic.com/claude-code/sdk)
- [Model Context Protocol](https://modelcontextprotocol.io)
- Design inspiration: claude.ai, Duolingo quiz flow, Kahoot UX patterns
