# Quasar | Quantum Software Applications Research League

## Como rodar

```bash
cd quasar-site
npm install
npm run dev
```

O servidor abre em `http://localhost:5173/`.

## Scripts

Execute a partir da pasta `quasar-site/`:

| Comando | Uso |
| --- | --- |
| `npm run dev` | Sobe o servidor de desenvolvimento do Vite. |
| `npm run build` | Verifica os tipos com `tsc -b` e gera o build estático em `dist/`. |
| `npm run preview` | Serve localmente o conteúdo de `dist/`. |
| `npm run lint` | Executa o `oxlint` no projeto. |
| `npm run knip` | Verifica arquivos, exportações e dependências sem uso. |
| `npx vitest run` | Executa os testes automatizados com Vitest. |
