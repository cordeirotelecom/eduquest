# 🚀 GUIA DE DEPLOY - EDUQUEST

## 📋 Pré-requisitos

- Conta no GitHub (usuário: cordeirotelecom)
- Git instalado no computador
- Todos os arquivos do projeto na pasta

## 🎯 MÉTODO 1: GitHub Pages (RECOMENDADO - GRÁTIS)

### Passo 1: Criar Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Faça login com usuário **cordeirotelecom**
3. Clique em "New repository" (botão verde)
4. Configure:
   - **Repository name:** `eduquest`
   - **Description:** "Plataforma educacional gamificada com 250+ questões"
   - **Public** (marque como público)
   - **NÃO** marque "Add a README" (já temos um)
5. Clique em "Create repository"

### Passo 2: Enviar Arquivos para o GitHub

Abra o PowerShell na pasta do projeto e execute:

```powershell
# Inicializar repositório Git
git init

# Adicionar todos os arquivos
git add .

# Fazer primeiro commit
git commit -m "🎓 Primeiro commit - EduQuest completo com 250 questões"

# Adicionar repositório remoto
git remote add origin https://github.com/cordeirotelecom/eduquest.git

# Renomear branch para main
git branch -M main

# Enviar para o GitHub
git push -u origin main
```

Se pedir credenciais:
- Username: `cordeirotelecom`
- Password: Use um **Personal Access Token** (veja como criar abaixo)

#### Como criar Personal Access Token:

1. GitHub → Settings (seu perfil)
2. Developer settings → Personal access tokens → Tokens (classic)
3. "Generate new token" → "Generate new token (classic)"
4. Note: "EduQuest Deploy"
5. Marque: **repo** (todas as opções)
6. "Generate token"
7. **COPIE O TOKEN** (aparece uma vez só!)
8. Use como senha no git push

### Passo 3: Ativar GitHub Pages

1. No repositório do GitHub, vá em **Settings**
2. No menu lateral, clique em **Pages**
3. Em "Source", selecione:
   - Branch: **main**
   - Folder: **/ (root)**
4. Clique em **Save**
5. Aguarde 1-2 minutos

✅ **Pronto!** Seu site estará em: `https://cordeirotelecom.github.io/eduquest`

---

## 🎯 MÉTODO 2: Netlify (Alternativa Fácil)

### Opção A: Deploy via Git

1. Acesse [netlify.com](https://netlify.com)
2. Faça login/cadastro
3. "New site from Git"
4. Conecte com GitHub
5. Selecione o repositório `eduquest`
6. Deploy settings:
   - Build command: (deixe vazio)
   - Publish directory: (deixe vazio ou `/`)
7. "Deploy site"

✅ Site publicado em: `https://[nome-aleatorio].netlify.app`

Você pode mudar o nome do site em: Site settings → Change site name

### Opção B: Deploy Manual (Drag and Drop)

1. Acesse [netlify.com](https://netlify.com)
2. Faça login
3. Arraste a PASTA INTEIRA do projeto para a área de deploy
4. Aguarde upload e processamento

✅ Pronto! Site no ar instantaneamente.

---

## 🎯 MÉTODO 3: Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com GitHub
3. "New Project"
4. Import repositório `eduquest`
5. Deploy settings:
   - Framework: Other
   - Build Command: (vazio)
   - Output Directory: (vazio)
6. "Deploy"

✅ Site publicado em: `https://eduquest.vercel.app`

---

## 📱 APÓS O DEPLOY

### Testar o Site

Visite a URL do seu site e teste:

- ✅ Landing page carrega
- ✅ Navegação entre páginas funciona
- ✅ Botão "Jogar Agora" abre o jogo
- ✅ Pode criar personagem
- ✅ Questões aparecem
- ✅ Progresso é salvo

### Atualizar o Site

Sempre que fizer mudanças:

```powershell
git add .
git commit -m "Descrição da mudança"
git push
```

O GitHub Pages atualiza automaticamente em 1-2 minutos!

---

## 🌟 CUSTOM DOMAIN (Opcional)

Se você tiver um domínio próprio (ex: eduquest.com.br):

### No GitHub Pages:

1. Settings → Pages
2. Custom domain: digite seu domínio
3. Save
4. No seu provedor de domínio, adicione:
   - Tipo: CNAME
   - Nome: www (ou @)
   - Valor: cordeirotelecom.github.io

### No Netlify:

1. Site settings → Domain management
2. Add custom domain
3. Siga instruções para configurar DNS

---

## 🔍 VERIFICAR STATUS

### GitHub Pages:

- Settings → Pages → mostra status e URL
- Verde = Publicado ✅
- Amarelo = Processando ⏳
- Vermelho = Erro ❌

### Netlify/Vercel:

- Dashboard mostra status em tempo real
- Log completo de deploy disponível

---

## 🆘 PROBLEMAS COMUNS

### "Failed to publish"
- Verifique se o repositório é público
- Certifique-se que index.html está na raiz

### "404 Not Found"
- Aguarde 2-3 minutos (deploy leva tempo)
- Force refresh: Ctrl+Shift+R
- Verifique se a branch está correta (main)

### "Site não atualiza"
- Limpe cache do navegador (Ctrl+F5)
- Pode levar alguns minutos para propagar

### Erro de autenticação Git
- Use Personal Access Token em vez de senha
- Verifique se o token tem permissão "repo"

---

## ✅ CHECKLIST FINAL

- [ ] Repositório criado no GitHub
- [ ] Todos os arquivos enviados (git push)
- [ ] GitHub Pages ativado
- [ ] Site acessível pela URL
- [ ] Landing page funciona
- [ ] Jogo funciona
- [ ] Links entre páginas funcionam
- [ ] README.md atualizado com URL do site
- [ ] Compartilhado com amigos! 🎉

---

## 📞 SUPORTE

Problemas? Verifique:

1. Console do navegador (F12) para erros
2. Status do GitHub Pages em Settings
3. Logs de deploy no Netlify/Vercel
4. Issues no repositório do GitHub

---

## 🎉 PARABÉNS!

Seu site EduQuest está no ar e acessível para o mundo todo!

**URL principal:** https://cordeirotelecom.github.io/eduquest

Compartilhe com:
- Alunos e professores
- Amigos e família
- Redes sociais
- Comunidades de educação

---

**Feito com ❤️ para educação**
**GitHub: @cordeirotelecom**
