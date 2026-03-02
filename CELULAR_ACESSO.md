# 📱 Como Acessar pelo Celular

## Opção 1: Computador e Celular na Mesma Rede WiFi (RECOMENDADO)

### Passo 1: Iniciar o Sistema
```bash
# Execute na raiz do projeto:
start-all.bat
```

### Passo 2: Descobrir o IP do Computador

O script vai mostrar algo assim:
```
🖥️  NO COMPUTADOR:
   Frontend: http://localhost:4200

📱 NO CELULAR (mesma rede WiFi):
   Frontend: http://192.168.1.100:4200
```

**Copie o IP mostrado** (ex: `192.168.1.100`)

### Passo 3: No Celular

1. **Conecte no WiFi** (mesma rede do computador)
2. Abra o navegador (Chrome, Firefox, Safari, etc)
3. Digite: `http://192.168.1.100:4200` (use o IP do seu computador)
4. Pronto! 🎉

---

## Opção 2: Usando Cabo USB (Android)

### Passo 1: Ativar Depuração USB
1. Android → Configurações → Sobre → Número da build (clique 7 vezes)
2. Volte e abra Opções de desenvolvedor
3. Ative "Depuração USB"

### Passo 2: Conectar e Criar Túnel
```bash
# No computador:
adb reverse tcp:4200 tcp:4200

# No celular, acesse:
http://localhost:4200
```

---

## Opção 3: Compartilhar Internet do PC (Hotspot)

### Windows 10/11:
1. Configurações → Rede → Hotspot pessoal
2. Ative "Compartilhamento de conexão"
3. Anote o nome e senha da rede
4. Conecte o celular nessa rede
5. Acesse: `http://192.168.137.1:4200`

---

## ⚠️ Problemas Comuns

### "Não consigo acessar http://192.168.1.100:4200"

**Solução 1:** Verifique o IP correto
```bash
# No computador, abra CMD:
ipconfig

# Procure por "IPv4 Address" (algo como 192.168.x.x)
```

**Solução 2:** Firewall está bloqueando?
```bash
# Permita na porta 4200:
netsh advfirewall firewall add rule name="Gestor Blocos" dir=in action=allow protocol=tcp localport=4200
```

**Solução 3:** Verifique se o servidor está rodando
```bash
# No computador, teste:
curl http://localhost:4200

# Se retornar HTML, está ok
```

### "A página carrega mas não mostra dados"

1. Verifique se Backend está rodando: `http://localhost:8080/api/attendances`
2. No celular, abra Console (F12) e verifique erros
3. Se o frontend estiver no celular, **não use `localhost` no API_URL**. Ajuste em `gestor-blocos-frontend/src/app/services/api.service.ts`:

```javascript
// Altere de:
API_URL: 'http://localhost:8080/api',

// Para:
API_URL: 'http://192.168.1.100:8080/api',  // Use o IP do seu computador
```

---

## ✅ Checklist para Funcionar

- [ ] Backend rodando (`mvnw spring-boot:run`)
- [ ] Frontend rodando (`npm start`)
- [ ] Celular na mesma WiFi que o computador
- [ ] IP correto no navegador do celular
- [ ] `API_URL` aponta para o IP correto (sem `localhost` no celular)

---

## 🎯 Acesso Rápido

| Dispositivo | URL |
|---|---|
| Computador | http://localhost:4200 |
| Celular (WiFi) | http://[seu-ip]:4200 |
| Backend | http://localhost:8080 |
| H2 Console | http://localhost:8080/h2-console 

---

**Dúvidas?** Verifique os logs no terminal!
