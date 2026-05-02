# PRD — Quiz Web sobre Claude Code
**Versão:** 2.0  
**Data:** 2026-05-02  
**Responsável:** jmodesto.adm@gmail.com

---

## 1. Visão Geral do Produto

### 1.1 Objetivo
Aplicação web interativa de quiz Verdadeiro/Falso sobre o **Claude Code**, com ranking global persistido via Supabase. Cobre desde conceitos de negócio para tomadores de decisão até funcionalidades técnicas avançadas para desenvolvedores.

### 1.2 Proposta de Valor
- Educar usuários sobre as capacidades reais do Claude Code de forma gamificada
- Corrigir equívocos comuns com feedback e explicação imediatos
- Competição saudável via leaderboard global
- Aprendizado progressivo: cada partida começa fácil e escala para avançado

### 1.3 Público-Alvo

| Perfil | Nível | Descrição |
|--------|-------|-----------|
| Gestor / Tomador de Decisão | Iniciante | Quer entender valor de negócio, licenciamento e casos de uso |
| Desenvolvedor iniciante | Intermediário | Usa o CLI mas quer aprofundar comandos, IDE e configurações |
| Desenvolvedor avançado | Avançado | Quer testar conhecimento em SDK, hooks, MCP e automação |

---

## 2. Mecânicas de Jogo

### 2.1 Estrutura de uma Partida
- **15 perguntas por partida**, selecionadas aleatoriamente do banco de questões
- **Dificuldade progressiva** dentro da partida:
  - Perguntas 1–5: nível Iniciante
  - Perguntas 6–10: nível Intermediário
  - Perguntas 11–15: nível Avançado
- Dentro de cada bloco de dificuldade, as perguntas são **embaralhadas aleatoriamente** a cada partida
- Cada partida é única — nenhuma rodada repetirá a mesma sequência de perguntas

### 2.2 Timer por Pergunta
- **20 segundos** por pergunta, com contagem regressiva visual
- Ao **zerar o timer**:
  1. A resposta é automaticamente registrada como **não respondida**
  2. O usuário é levado à tela de feedback mostrando **"Pergunta Perdida"**
  3. A explicação correta é exibida normalmente
  4. Na pontuação, conta como **resposta errada** (0 pontos)
  5. O streak é **quebrado**

### 2.3 Sistema de Pontuação

| Situação | Pontos |
|----------|--------|
| Resposta correta (tempo restante ≤ 12s) | 10 pts |
| Resposta correta + bônus velocidade (tempo restante > 12s) | 15 pts |
| Resposta errada | 0 pts |
| Timer esgotado (pergunta perdida) | 0 pts |

**Score máximo por partida:** 15 × 15 = 225 pontos (todas certas e todas rápidas)  
**Score base por partida:** 15 × 10 = 150 pontos (todas certas sem bônus)

O badge é calculado sobre o **score base** (150 pts), tratando o bônus de velocidade como extra — isso garante que quem acerta tudo devagar ainda pode ser Mestre.

### 2.4 Badges de Resultado

| % do Score Base (150 pts) | Badge | Título | Mensagem |
|--------------------------|-------|--------|---------|
| 0–40% (0–60 pts) | 🔰 | Explorador | "Você está começando a jornada!" |
| 41–70% (61–105 pts) | ⚡ | Praticante | "Bom domínio das funcionalidades!" |
| 71–89% (106–133 pts) | 🚀 | Especialista | "Você domina o Claude Code!" |
| 90–100% (134–150+ pts) | 🏆 | Mestre Claude Code | "Conhecimento de elite!" |

### 2.5 Sistema de Streak
- Indicador visual de combo por acertos consecutivos
- Milestones: 3+, 5+, 10+ acertos seguidos
- Badge pulsante ao atingir milestone
- Streak quebrado por erro ou timeout
- `maxStreak` da partida exibido na tela de resultado

### 2.6 Leaderboard Global
- Top 10 melhores pontuações de todos os jogadores
- Filtros: **Todos os Tempos** / **Semana** / **Hoje**
- Cada entrada armazena: nome do jogador, score, badge conquistado, data
- Persistido no **Supabase** (acesso global e gratuito)
- Ao final da partida, o jogador pode **optar por salvar** sua pontuação informando um nome/apelido
- Salvamento é opcional — o quiz pode ser jogado sem salvar

---

## 3. Fluxo de Telas

```
Welcome → [Leaderboard opcional] → Quiz (15 perguntas)
  └─ Por pergunta: Playing → Feedback (acerto/erro/timeout) → Playing
                                                           └─ Review Final → Salvar no Ranking?
                                                                            └─ Leaderboard
```

### 3.1 Tela de Boas-Vindas (`/`)
- Logo + título + descrição de 1 linha
- Botão principal: **"Iniciar Quiz"**
- Link secundário: **"Ver Ranking"**
- Indicador de quantas perguntas tem no banco total

### 3.2 Tela de Quiz (`/quiz`)
- Barra de progresso: "Pergunta X de 15"
- Indicador de dificuldade atual (Iniciante / Intermediário / Avançado)
- Timer circular com mudança de cor: verde → amarelo → vermelho
- Indicador de streak (visível a partir de 3+)
- Texto da pergunta
- Botões **Verdadeiro** / **Falso**
- Atalhos de teclado: `V` = Verdadeiro, `F` = Falso

### 3.3 Tela de Feedback (inline, após cada resposta)
Exibida no lugar dos botões, sem troca de rota:

| Estado | Visual |
|--------|--------|
| Acerto | Flash verde + ✓ + pontos ganhos |
| Erro | Flash vermelho + ✗ + resposta correta destacada + explicação |
| Timeout | Badge especial "⏰ Pergunta Perdida" + resposta correta + explicação |

- Botão **"Próxima Pergunta"** (ou `Enter`)
- Na última pergunta: botão **"Ver Resultado"**

### 3.4 Tela de Resultado Final (`/result`)
Exibida após a 15ª pergunta:
- Badge conquistado (com animação)
- Score final + score máximo possível
- Acertos / Erros / Perdidas (timeout)
- Max streak da partida
- Placar por categoria temática (ex: "Fundamentos: 4/5 ✓")
- Botão **"Revisar Perguntas"** → abre tela de revisão
- Botão **"Salvar no Ranking"** → abre modal para inserir nome
- Botão **"Jogar Novamente"**

### 3.5 Tela de Revisão (`/result/review`)
- Lista todas as 15 perguntas da partida
- Para cada pergunta:
  - Texto da pergunta
  - Resposta correta (Verdadeiro / Falso) sempre visível
  - Resposta do jogador com indicador visual (✓ / ✗ / ⏰)
  - Explicação completa
  - Categoria e nível de dificuldade
- Botão voltar ao resultado

### 3.6 Tela de Leaderboard (`/leaderboard`)
- Top 10 pontuações com filtros Todos / Semana / Hoje
- Cada linha: posição, nome, score, badge, data
- Destaque se o jogador atual estiver no top 10
- Botão "Jogar Agora"

---

## 4. Banco de Perguntas

### 4.1 Especificação
- **Total:** 40–50 perguntas (seed inicial: 40)
- **Formato:** Verdadeiro / Falso exclusivamente
- **Armazenamento:** arquivo JSON local (`/src/data/questions.json`)
- **Distribuição por dificuldade:**
  - Iniciante: ~15 questões
  - Intermediário: ~15 questões
  - Avançado: ~15 questões (pode exceder para ter margem no shuffle)

### 4.2 Categorias Temáticas

| Categoria | Código | Descrição |
|-----------|--------|-----------|
| Fundamentos | `fundamentals` | O que é Claude Code, plataformas, autenticação, licenciamento, planos |
| APIs e Integrações | `api` | Agent SDK, MCP, HTTP hooks, integrações IDE (VS Code, JetBrains) |
| Boas Práticas | `best-practices` | Permissões, segurança, CLAUDE.md, configurações de projeto e organização |
| Features e Produtividade | `features` | Slash commands, hooks, worktrees, headless mode, checkpoints, memória |

### 4.3 Estrutura JSON das Perguntas

```typescript
interface Question {
  id: string;                   // ex: "f01", "a12"
  text: string;                 // PT-BR, max ~200 chars
  answer: boolean;              // true = Verdadeiro, false = Falso
  explanation: string;          // PT-BR, 1–3 frases explicando o porquê
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: 'fundamentals' | 'api' | 'best-practices' | 'features';
}
```

### 4.4 Seed Inicial de Perguntas (40 questões)

#### Fundamentos — Iniciante (10)

| ID | Pergunta | Resposta | Explicação |
|----|---------|----------|-----------|
| f01 | Claude Code é uma ferramenta exclusiva para macOS. | Falso | Claude Code roda em Windows, macOS e Linux via CLI. |
| f02 | Para usar o Claude Code é obrigatório ter uma conta Anthropic ou API key. | Verdadeiro | Autenticação é obrigatória via conta claude.ai ou chave de API. |
| f03 | Claude Code possui extensões oficiais para VS Code e JetBrains. | Verdadeiro | Há extensões oficiais para ambas as IDEs, além do uso via terminal. |
| f04 | Todo código é enviado automaticamente para os servidores da Anthropic ao usar Claude Code. | Falso | O código fica local por padrão; somente features de nuvem enviam dados. |
| f05 | Claude Code está incluído nos planos Pro, Team e Enterprise sem custo adicional. | Verdadeiro | Não há licença separada — o acesso faz parte dos planos existentes. |
| f06 | Claude Code é voltado exclusivamente para desenvolvedores. | Falso | Gestores e times de produto também usam para análise, documentação e automação. |
| f07 | Contas Enterprise permitem configurar políticas centralizadas para toda a organização. | Verdadeiro | Admins podem implantar managed settings que se aplicam a todos os usuários. |
| f08 | O Claude Code só funciona como ferramenta de terminal. | Falso | Além do CLI, há extensões para IDEs e a interface web claude.ai/code. |
| f09 | Claude Code pode criar commits, branches e pull requests via integração nativa com Git. | Verdadeiro | Suporte nativo a Git incluindo commits, PRs e gestão de branches. |
| f10 | Claude Code pode ser acessado via interface web, sem instalar nada localmente. | Verdadeiro | claude.ai/code oferece execução em ambiente cloud da Anthropic. |

#### Boas Práticas — Iniciante (5)

| ID | Pergunta | Resposta | Explicação |
|----|---------|----------|-----------|
| b01 | O arquivo CLAUDE.md é carregado automaticamente para definir o contexto do projeto. | Verdadeiro | CLAUDE.md é lido automaticamente e guia o comportamento do Claude no projeto. |
| b02 | O modo de permissão "bypassPermissions" é recomendado para uso em produção. | Falso | Esse modo desativa confirmações de segurança e deve ser usado apenas em ambientes controlados. |
| b03 | Configurações de projeto no .claude/settings.json podem ser versionadas e compartilhadas via Git. | Verdadeiro | Isso permite que toda a equipe use as mesmas configurações de segurança e comportamento. |
| b04 | É possível ter um CLAUDE.md global (para todos os projetos) e um específico por projeto. | Verdadeiro | CLAUDE.md pode existir em ~/.claude/ (global) e na raiz de cada projeto. |
| b05 | Hooks no Claude Code servem apenas para logging de ações. | Falso | Hooks podem bloquear ações, modificar inputs, aprovar tarefas automaticamente e integrar com sistemas externos. |

#### Features e Produtividade — Intermediário (10)

| ID | Pergunta | Resposta | Explicação |
|----|---------|----------|-----------|
| p01 | O comando /compact reduz o histórico para economizar tokens no contexto. | Verdadeiro | /compact compacta mensagens antigas para manter o contexto dentro dos limites. |
| p02 | O Claude Code cria checkpoints automáticos, permitindo desfazer mudanças. | Verdadeiro | O sistema de checkpoints permite reverter alterações feitas pelo Claude. |
| p03 | O modo headless permite execução não-interativa via scripts e pipelines de CI/CD. | Verdadeiro | Flags como --headless permitem uso em automações sem interface de usuário. |
| p04 | Claude Code só consegue editar um arquivo por vez em uma tarefa. | Falso | Claude Code pode editar múltiplos arquivos em paralelo dentro de uma mesma tarefa. |
| p05 | O contexto de memória ativa é perdido ao fechar a sessão do terminal. | Verdadeiro | A memória de sessão não persiste automaticamente — use CLAUDE.md ou o sistema de memória explícito. |
| p06 | O slash command /review analisa as mudanças pendentes e fornece feedback de qualidade. | Verdadeiro | /review avalia o diff atual e sugere melhorias antes de um commit. |
| p07 | O Claude Code suporta múltiplos níveis de configuração: global, projeto e por servidor MCP. | Verdadeiro | Cada nível pode sobrescrever o anterior com escopo progressivo. |
| p08 | Git worktrees permitem executar múltiplos agentes Claude em paralelo em branches isolados. | Verdadeiro | Cada worktree cria um ambiente de trabalho isolado, sem conflito entre agentes. |
| p09 | O histórico de conversas do Claude Code não pode ser retomado após fechar o terminal. | Falso | O Claude Code permite retomar sessões anteriores usando o comando /resume. |
| p10 | Claude Code pode ser configurado com modo "Fast" para respostas mais rápidas. | Verdadeiro | O modo Fast usa Claude Opus 4.6 otimizado para maior velocidade de output. |

#### APIs e Integrações — Intermediário (5)

| ID | Pergunta | Resposta | Explicação |
|----|---------|----------|-----------|
| a01 | Servidores MCP precisam ser configurados explicitamente no settings.json. | Verdadeiro | MCPs não são ativados automaticamente — exigem configuração manual no projeto ou global. |
| a02 | O Agent SDK do Claude está disponível apenas em Python. | Falso | O Agent SDK está disponível em TypeScript e Python. |
| a03 | Hooks do tipo HTTP permitem que sistemas externos aprovem ou bloqueiem ações do Claude. | Verdadeiro | Hooks HTTP enviam eventos para servidores externos que respondem com allow/block. |
| a04 | Servidores MCP customizados só podem se comunicar via HTTP. | Falso | MCPs suportam transporte stdio e HTTP/SSE, permitindo diferentes arquiteturas. |
| a05 | O Agent SDK e o Claude Code CLI compartilham a mesma arquitetura de ferramentas e hooks. | Verdadeiro | Isso permite portar agentes desenvolvidos no SDK diretamente para o CLI. |

#### APIs e Integrações — Avançado (5)

| ID | Pergunta | Resposta | Explicação |
|----|---------|----------|-----------|
| a06 | Prompt caching no Agent SDK reduz custos em chamadas repetidas com contexto similar. | Verdadeiro | Cache armazena prefixos de contexto, reduzindo tokens cobrados em chamadas subsequentes. |
| a07 | Subagentes são instâncias separadas do Claude com ferramentas e instruções próprias. | Verdadeiro | Claude pode delegar tarefas a subagentes especializados com escopo restrito de ferramentas. |
| a08 | No modo headless, Claude Code aceita entrada apenas via argumentos de linha de comando. | Falso | Aceita também entrada via stdin em formato JSON, facilitando integração com pipelines. |
| a09 | O Claude Code suporta orquestração de múltiplos agentes com um agente orquestrador central. | Verdadeiro | A arquitetura multi-agent permite um orquestrador coordenar subagentes especializados. |
| a10 | O modelo utilizado pelo Claude Code é fixo e não pode ser alterado pelo usuário. | Falso | O modelo pode ser configurado nas settings, incluindo Opus, Sonnet e Haiku. |

#### Boas Práticas — Avançado (5)

| ID | Pergunta | Resposta | Explicação |
|----|---------|----------|-----------|
| bp01 | Configurações gerenciadas pela organização (managed settings) podem sobrescrever settings de projeto. | Verdadeiro | Admins impõem configurações com precedência sobre as locais — importante para compliance. |
| bp02 | É seguro usar bypassPermissions em pipelines de CI/CD com acesso a repositórios de produção. | Falso | Mesmo em CI/CD, bypassPermissions deve ser combinado com permissões granulares bem definidas. |
| bp03 | O Claude Code pode ser usado como biblioteca programática sem interface de usuário. | Verdadeiro | Via Agent SDK é possível criar agentes headless 100% programáticos. |
| bp04 | Ao usar worktrees, alterações em um branch podem afetar outros worktrees ativos. | Falso | Worktrees são isolados — mudanças em um não afetam os demais. |
| bp05 | É recomendado versionar o .claude/settings.json junto com o código do projeto. | Verdadeiro | Isso garante que toda a equipe compartilhe as mesmas permissões e configurações de comportamento. |

---

## 5. Requisitos Técnicos

### 5.1 Stack

| Camada | Tecnologia | Justificativa |
|--------|-----------|---------------|
| Framework | Next.js 14 (App Router) | SSR, file-based routing, deploy nativo no Vercel |
| Linguagem | TypeScript | Type safety em todo o projeto |
| Estilos | Tailwind CSS v3 | Utility-first, tema customizável, dark mode nativo |
| State | React Context + useReducer | Sem overhead de lib externa para esse escopo |
| Banco de Dados | Supabase (PostgreSQL) | Leaderboard global, gratuito, real-time ready |
| Deploy | Vercel | CI/CD automático via GitHub, preview por PR |

### 5.2 Estrutura de Arquivos

```
quiz-claude-code/
├── app/
│   ├── layout.tsx              # Root layout + providers
│   ├── page.tsx                # Welcome screen
│   ├── quiz/
│   │   └── page.tsx            # Quiz (15 perguntas)
│   ├── result/
│   │   ├── page.tsx            # Resultado final
│   │   └── review/
│   │       └── page.tsx        # Revisão das perguntas
│   └── leaderboard/
│       └── page.tsx            # Ranking global
├── components/
│   ├── QuestionCard.tsx        # Pergunta + botões V/F
│   ├── Timer.tsx               # Circular countdown
│   ├── ProgressBar.tsx         # Progresso da partida
│   ├── FeedbackPanel.tsx       # Feedback pós-resposta (acerto/erro/timeout)
│   ├── StreakIndicator.tsx     # Combo de acertos
│   ├── ResultScreen.tsx        # Resultado + badge
│   ├── ReviewScreen.tsx        # Lista revisão de perguntas
│   ├── LeaderboardTable.tsx    # Tabela do ranking
│   └── SaveScoreModal.tsx      # Modal salvar pontuação
├── lib/
│   ├── supabase.ts             # Client Supabase
│   ├── questions.ts            # Loader + shuffle das perguntas
│   └── scoring.ts              # calculatePoints, getBadge
├── hooks/
│   ├── useQuiz.ts              # Reducer + contexto do quiz
│   └── useTimer.ts             # Timer por pergunta
├── data/
│   └── questions.json          # Banco de 40 perguntas
├── types/
│   └── quiz.ts                 # Interfaces TypeScript
└── public/
    └── favicon.svg
```

### 5.3 Tipos TypeScript Principais

```typescript
type Difficulty = 'beginner' | 'intermediate' | 'advanced';
type Category = 'fundamentals' | 'api' | 'best-practices' | 'features';

interface Question {
  id: string;
  text: string;
  answer: boolean;
  explanation: string;
  difficulty: Difficulty;
  category: Category;
}

interface AnsweredQuestion {
  questionId: string;
  userAnswer: boolean | null;   // null = timeout
  isCorrect: boolean;
  timeSpent: number;
  pointsEarned: number;
}

interface QuizState {
  mode: 'welcome' | 'playing' | 'feedback' | 'result';
  questions: Question[];        // 15 selecionadas e embaralhadas
  currentIndex: number;
  score: number;
  streak: number;
  maxStreak: number;
  answers: AnsweredQuestion[];
  timeLeft: number;
  lastAnswerCorrect: boolean | null;
  wasTimeout: boolean;          // true quando a pergunta atual foi perdida por tempo
}

interface LeaderboardEntry {
  id: string;
  player_name: string;
  score: number;
  badge: string;
  correct_count: number;
  created_at: string;
}
```

### 5.4 Supabase — Schema

```sql
create table public.leaderboard (
  id          uuid primary key default gen_random_uuid(),
  player_name text not null check (char_length(player_name) between 2 and 20),
  score       int  not null check (score >= 0),
  badge       text not null,
  correct_count int not null,
  created_at  timestamptz default now()
);

-- índice para queries de ranking
create index leaderboard_score_idx on public.leaderboard (score desc);

-- RLS: leitura pública, escrita pública (sem auth para reduzir fricção)
alter table public.leaderboard enable row level security;
create policy "Leitura pública" on public.leaderboard for select using (true);
create policy "Inserção pública" on public.leaderboard for insert with check (true);
```

### 5.5 Lógica de Seleção e Embaralhamento

```typescript
// lib/questions.ts
function selectQuestionsForGame(all: Question[]): Question[] {
  const byDifficulty = {
    beginner:     shuffle(all.filter(q => q.difficulty === 'beginner')).slice(0, 5),
    intermediate: shuffle(all.filter(q => q.difficulty === 'intermediate')).slice(0, 5),
    advanced:     shuffle(all.filter(q => q.difficulty === 'advanced')).slice(0, 5),
  };
  // Ordem progressiva: 5 iniciante → 5 intermediário → 5 avançado
  return [...byDifficulty.beginner, ...byDifficulty.intermediate, ...byDifficulty.advanced];
}
```

### 5.6 Variáveis de Ambiente

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

---

## 6. Design System

### 6.1 Identidade Visual — Dark Mode + Laranja Anthropic

```
Background:   #0a0a0a   (preto suave)
Surface:      #141414   (card/container)
Surface-2:    #1e1e1e   (hover states)
Primary:      #E8602A   (laranja Anthropic)
Primary-hover:#FF7A44   (laranja claro)
Correct:      #22c55e   (verde)
Wrong:        #ef4444   (vermelho)
Timeout:      #f59e0b   (âmbar)
Text:         #f8fafc   (branco)
Text-muted:   #94a3b8   (cinza claro)
Border:       #2a2a2a   (bordas sutis)
```

### 6.2 Tipografia

- **UI:** Inter (Google Fonts) — headings 700, body 400
- **Técnico/Labels:** JetBrains Mono — comandos, IDs, categorias

### 6.3 Timer — Estados Visuais

| Tempo Restante | Cor do Timer |
|---------------|-------------|
| > 12s | Verde (`#22c55e`) |
| 5–12s | Âmbar (`#f59e0b`) |
| < 5s | Vermelho (`#ef4444`) com pulso |

### 6.4 Responsividade

- Mobile-first (320px+)
- Cards: full-width mobile, `max-w-2xl` centrado em desktop
- Botões V/F: stacked em mobile, side-by-side em tablet+
- Leaderboard: tabela scrollável em mobile

---

## 7. Comportamentos Específicos

### 7.1 Timer Esgotado

1. Timer chega a 0
2. `dispatch({ type: 'TIMEOUT' })`
3. Estado muda para `feedback` com `wasTimeout: true`
4. FeedbackPanel exibe badge âmbar "⏰ Tempo Esgotado — Pergunta Perdida"
5. Resposta correta aparece destacada
6. Explicação exibida normalmente
7. Streak é zerado
8. Score não é alterado (0 pts)
9. Usuário clica "Próxima" ou pressiona `Enter`

### 7.2 Resposta Errada

1. Botão clicado
2. Flash vermelho + ícone ✗
3. Resposta correta destacada com borda verde
4. Resposta errada destacada com borda vermelha
5. Explicação exibida abaixo
6. Streak zerado

### 7.3 Salvar no Ranking

1. Ao final da partida, botão "Salvar no Ranking" abre modal
2. Modal pede: campo de texto para nome/apelido (2–20 caracteres)
3. Ao confirmar: POST para Supabase `leaderboard`
4. Confirmação visual (toast de sucesso)
5. Redireciona para `/leaderboard` com destaque na posição conquistada
6. Ação é **opcional** — quiz pode terminar sem salvar

### 7.4 Tela de Revisão

- Acessível após o resultado final via botão "Revisar"
- Exibe as 15 perguntas na ordem em que foram apresentadas
- Cada pergunta mostra: texto, resposta correta, resposta do usuário, ícone de resultado, explicação, categoria
- Não há navegação para "próxima pergunta" — é uma lista scrollável
- Botão "Voltar ao Resultado" no topo fixo

---

## 8. Critérios de Aceitação — MVP (v1.0)

### Funcional
- [ ] Welcome screen com botão Iniciar e link Leaderboard
- [ ] Seleção de 15 questões com dificuldade progressiva (5+5+5) e shuffle por bloco
- [ ] Timer de 20s por pergunta com contagem regressiva visual
- [ ] Timeout → feedback "Pergunta Perdida" + resposta correta + explicação
- [ ] Resposta errada → destaque da resposta correta + explicação
- [ ] Resposta correta → feedback verde + pontos ganhos + streak
- [ ] Pontuação acumulativa com bônus de velocidade (>12s restantes = 15 pts)
- [ ] Streak visual com milestones 3+, 5+, 10+
- [ ] Tela de resultado com badge, score, acertos/erros/timeouts, maxStreak
- [ ] Placar por categoria temática na tela de resultado
- [ ] Tela de revisão com todas as 15 perguntas, respostas e explicações
- [ ] Modal "Salvar no Ranking" com campo de nome (opcional)
- [ ] Leaderboard global persistido no Supabase, com filtros Todos/Semana/Hoje
- [ ] Botão "Jogar Novamente" que reinicia com novo shuffle
- [ ] Atalhos de teclado: `V`/`F` para responder, `Enter` para avançar no feedback

### Técnico
- [ ] Next.js 14 App Router + TypeScript + Tailwind
- [ ] Dark mode com paleta laranja Anthropic
- [ ] 40 perguntas em `/data/questions.json`
- [ ] Responsivo mobile (320px+) e desktop
- [ ] Deploy no Vercel com variáveis de ambiente configuradas
- [ ] Schema Supabase criado com RLS habilitado
- [ ] Sem erros de TypeScript (`tsc --noEmit` limpo)

### Qualidade
- [ ] Contraste WCAG AA nos elementos de texto principais
- [ ] `aria-label` nos botões de resposta e timer
- [ ] Foco visível em todos os elementos interativos
- [ ] Nenhuma pergunta duplicada na mesma partida

---

## 9. Fora do Escopo — v1.0

- Autenticação de usuário (o ranking usa apenas nome livre)
- Modo de dificuldade selecionável manualmente (só progressivo)
- Perguntas de múltipla escolha
- Modo escuro/claro (só dark mode)
- Internacionalização — apenas Português (BR)
- Animação de confetti (v1.1)
- Compartilhamento de resultado em redes sociais (v1.1)

---

## 10. Roadmap Pós-MVP (v1.1)

- [ ] Confetti na conquista do badge Mestre
- [ ] Compartilhamento de resultado (card para copiar/colar)
- [ ] Modo "Desafio" — selecionar categoria específica
- [ ] Conquistas desbloqueáveis (ex: "Primeiro Mestre", "Streak de 10")
- [ ] Animações de transição entre perguntas
- [ ] Expandir banco para 60+ perguntas

---

## 11. Deploy

### Vercel
1. Conectar repositório GitHub ao Vercel
2. Configurar variáveis de ambiente: `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy automático em push para `main`
4. Preview automático em pull requests

### Supabase
1. Criar projeto no Supabase (free tier)
2. Executar o SQL do schema (seção 5.4)
3. Copiar URL e anon key para as variáveis de ambiente do Vercel

---

## 12. Referências

- [Documentação oficial Claude Code](https://docs.anthropic.com/claude-code)
- [Claude Code Agent SDK](https://docs.anthropic.com/claude-code/sdk)
- [Model Context Protocol](https://modelcontextprotocol.io)
- [Supabase Docs](https://supabase.com/docs)
- [Next.js 14 App Router](https://nextjs.org/docs/app)
- Design inspiration: Anthropic brand, Duolingo quiz flow, Kahoot UX patterns
