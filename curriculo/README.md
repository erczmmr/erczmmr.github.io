# Currículo x vaga

Site estático que compara um currículo com o anúncio de uma vaga. Funciona no GitHub Pages, sem servidor e sem custo.

| Arquivo | Para que serve |
| --- | --- |
| `base-conhecimento.js` | A base que a análise consulta: 264 competências em 16 áreas, sinônimos, pesos, regras do currículo e perguntas de entrevista. **É o arquivo para editar.** |
| `motor.js` | Lê os dois textos, compara, calcula a nota e monta as dicas |
| `app.js`, `index.html` | Tela, leitura de PDF/Word e busca da vaga pelo link |
| `lib/` | pdf.js, mammoth (Word) e a fonte |

## Como a nota é calculada

Cada parte vale um peso (`PESOS`). O que a vaga não pede sai da conta. Requisito vale 1, atividade 0,6 e diferencial 0,35. Ter algo parecido vale 0,4. Se faltar mais da metade dos conhecimentos obrigatórios, a nota para em 58. Os pesos são um ponto de partida: ajuste testando com vagas reais.

## Limites

- **LinkedIn:** o perfil exige login, então o site pede o PDF que o próprio LinkedIn gera.
- **Link da vaga:** passa pelo serviço externo Jina Reader (`r.jina.ai`), que tem limite de uso. Sites que bloqueiam leitura pedem o texto colado.
- **Regras, não IA:** o site só reconhece bem o que está na base. Linhas desconhecidas são comparadas por palavras em comum.
- Currículo em imagem ou foto não é lido.

Para testar no computador: `python3 -m http.server` nesta pasta.
