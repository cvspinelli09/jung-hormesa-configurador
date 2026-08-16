# 03 — Identidade Visual (Provisória)

**Não é a identidade definitiva** da Jung-Hormesa — a marca real ainda não foi fornecida. Uso
apenas de texto "Jung-Hormesa" no cabeçalho; nenhum logotipo foi inventado.

## Tokens (centralizados em `src/app/globals.css`)

| Token | Uso | Valor provisório |
|---|---|---|
| `--color-brand-primary` / shadcn `--primary` | cor principal | azul-escuro `#0b2340` |
| `--color-brand-accent` | destaque/CTA | laranja `#f5821f` |
| `--background` | fundo | cinza muito claro `#f7f8fa` |
| `--radius-*` | raio dos cartões/botões | escala shadcn (`--radius: 0.625rem`) |
| `--shadow-*`, `--content-width` | sombra e largura máxima de conteúdo | ver `globals.css` |

## Diretrizes

- Visual industrial moderno, bastante espaço entre elementos, cartões claros, ícones lineares
  (usar `lucide-react`, já instalado via shadcn).
- Tipografia limpa (fonte padrão do projeto, Geist — mantida do scaffold).
- Nenhuma foto genérica sem função; nenhuma cor fixa espalhada em componentes — sempre via
  tokens/classes utilitárias que leem os tokens.
- Quando a marca real for definida, trocar apenas os valores em `globals.css` — nenhum
  componente deve precisar mudar.
