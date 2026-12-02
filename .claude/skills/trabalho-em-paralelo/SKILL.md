---
name: trabalho-em-paralelo
description: "Divide uma tarefa do Vestígios entre vários agentes (frentes no mesmo checkout ou worktrees isolados) e junta o resultado sem conflito nem regressão. Use quando a tarefa for grande o bastante para ser dividida."
---

# Trabalho em paralelo

Regras de Git em `CLAUDE.md`, seção "Git".

## Dividir

- **Frentes no mesmo checkout:** cada frente recebe uma lista fechada de arquivos e não toca nos dos outros. Quando precisar mudar um arquivo de outra frente, devolve o pedido para quem integra.
- **Worktrees isolados:** ficam em `.claude/worktrees/` e partem da `main`, não da branch atual. Traga para eles o que a branch tem e a `main` ainda não tem, ou espere conflitos na volta.
- Um servidor só, na 5180. Quem precisar de outro sobe numa porta própria e o derruba no fim.

## Juntar

1. `git merge --no-ff --no-commit <branch>`, resolvendo os conflitos com os dois lados (as duas mudanças costumam valer).
2. `.memory/decisions.md`: adendos em ordem cronológica.
3. `npm run verificar`, `npm run format:check` e a skill `verificar-no-chrome`.
4. Commit `chore: junta <assunto>`.

## Conferir

- Um verificador que não escreveu o código confere cada frente e tenta refutar a correção. O que ele achar volta para conserto antes do merge.

## Limpar (com autorização)

- Worktrees e branches de agente já juntados, `git fetch --prune` e a `main` local atualizada.
