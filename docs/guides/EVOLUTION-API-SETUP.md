# Guia de Deploy - Evolution API (WhatsApp)

## Visao Geral

O Gestao Ignite usa a [Evolution API](https://doc.evolution-api.com/) como provedor de WhatsApp para notificacoes automaticas. A Evolution API e open-source e self-hosted, sem custos de API.

## Pre-requisitos

- VPS ou servidor com Docker instalado (minimo 1GB RAM)
- Dominio ou IP publico (para webhooks futuros)
- Numero de WhatsApp dedicado para o bot

## Opcao 1: Deploy com Docker (Recomendado)

```bash
# 1. Criar diretorio
mkdir evolution-api && cd evolution-api

# 2. Criar docker-compose.yml
cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  evolution-api:
    image: atendai/evolution-api:latest
    container_name: evolution-api
    restart: always
    ports:
      - "8080:8080"
    environment:
      - SERVER_URL=http://SEU_IP_OU_DOMINIO:8080
      - AUTHENTICATION_API_KEY=SUA_CHAVE_SECRETA_AQUI
      - AUTHENTICATION_EXPOSE_IN_FETCH_INSTANCES=true
      - DEL_INSTANCE=false
    volumes:
      - evolution_instances:/evolution/instances
      - evolution_store:/evolution/store

volumes:
  evolution_instances:
  evolution_store:
EOF

# 3. Subir o container
docker compose up -d

# 4. Verificar se esta rodando
docker logs evolution-api
```

## Opcao 2: Deploy na Railway/Render

1. Fork o repositorio: https://github.com/EvolutionAPI/evolution-api
2. Conecte ao Railway/Render
3. Configure as variaveis de ambiente:
   - `SERVER_URL`: URL publica do servico
   - `AUTHENTICATION_API_KEY`: Chave de API segura

## Configuracao Pos-Deploy

### 1. Criar Instancia

```bash
curl -X POST http://SEU_SERVER:8080/instance/create \
  -H "Content-Type: application/json" \
  -H "apikey: SUA_CHAVE_SECRETA_AQUI" \
  -d '{
    "instanceName": "gestao-ignite",
    "qrcode": true
  }'
```

### 2. Conectar WhatsApp

```bash
# Obter QR Code para escanear com o WhatsApp
curl http://SEU_SERVER:8080/instance/connect/gestao-ignite \
  -H "apikey: SUA_CHAVE_SECRETA_AQUI"
```

Escaneie o QR code com o WhatsApp do numero dedicado ao bot.

### 3. Configurar no Gestao Ignite

Adicione ao `.env` ou `.env.local`:

```env
EVOLUTION_API_URL=http://SEU_SERVER:8080
EVOLUTION_API_KEY=SUA_CHAVE_SECRETA_AQUI
EVOLUTION_INSTANCE=gestao-ignite
```

### 4. Testar Envio

```bash
curl -X POST http://localhost:3000/api/whatsapp \
  -H "Content-Type: application/json" \
  -H "Cookie: SEU_AUTH_COOKIE" \
  -d '{
    "phone": "5511999999999",
    "message": "Teste de notificacao do Gestao Ignite!"
  }'
```

## Cadastro dos Numeros da Equipe

1. Acesse **Configuracoes > Equipe** no sistema
2. Para cada membro, preencha o campo "WhatsApp" com o numero completo (ex: 5511999999999)
3. As notificacoes serao enviadas automaticamente para os numeros cadastrados

## Notificacoes Configuradas

| Notificacao | Trigger | Canal |
|-------------|---------|-------|
| Tarefa atribuida | Ao atribuir tarefa | WhatsApp + Email |
| Prazo D-1 | Cron diario 8h | WhatsApp + Email |
| Tarefa atrasada | Cron diario 8h | WhatsApp + Email |
| Resumo semanal | Cron segunda 9h | WhatsApp + Email |
| Resumo pos-reuniao | Ao processar reuniao | WhatsApp |

## Seguranca

- Use HTTPS em producao (coloque atras de um proxy reverso como Nginx/Caddy)
- Nunca exponha a API key em codigo frontend
- Considere usar uma VPN para acesso ao painel de admin
- Mantenha o Docker atualizado

## Troubleshooting

| Problema | Solucao |
|----------|---------|
| QR code nao aparece | Reinicie o container: `docker restart evolution-api` |
| Mensagens nao enviadas | Verifique se o WhatsApp esta conectado: GET /instance/connectionState/gestao-ignite |
| Erro 401 | Confira a API key no .env |
| Desconectou | Re-escaneie o QR code, considere usar webhook de reconexao |
