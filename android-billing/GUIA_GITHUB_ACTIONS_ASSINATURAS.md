# Guia Didático: Assinaturas Bronze, Prata e Ouro via GitHub Actions + Google Play

## 1. Por que o Google Play Console pediu "Faça upload de um novo APK"?
O Google Play Console só libera o botão **Criar assinatura** depois que detecta um `.aab` (Android App Bundle) que contenha:
- A biblioteca oficial `com.android.billingclient:billing`
- A permissão `<uses-permission android:name="com.android.vending.BILLING" />`

O workflow `.github/workflows/android-billing-aab.yml` injeta tudo isso automaticamente e gera o `.aab` pronto para você!

## 2. Como configurar os 4 Secrets no GitHub (para assinar o .aab)
No seu repositório do GitHub (`camera3tuca/Swing-Trade-AI-`), acesse:
**Settings → Secrets and variables → Actions → New repository secret**

Cadastre os 4 segredos abaixo usando o arquivo `.jks`/`.keystore` de upload do seu app:
1. `ANDROID_KEYSTORE_BASE64` → conteúdo da sua keystore convertido em Base64 (`base64 -w 0 sua-chave.jks`)
2. `ANDROID_KEYSTORE_PASSWORD` → senha da keystore
3. `ANDROID_KEY_ALIAS` → apelido (alias) da chave
4. `ANDROID_KEY_PASSWORD` → senha da chave

> **Dica:** Se você publicava pelo WebIntoApp antes, verifique na tela de download do WebIntoApp se ele fornece a chave de upload (`.jks`) ou peça a **Redefinição da chave de upload** em *Google Play Console → Integridade do app → Assinatura de apps do Google Play*.

## 3. Como gerar o `.aab` no GitHub Actions
1. Envie (push/sync) este projeto do AI Studio para o GitHub.
2. No GitHub, abra a aba **Actions**.
3. Clique em **Build Android AAB com Assinaturas (Play Billing)**.
4. Clique em **Run workflow**, preencha:
   - `version_name`: ex. `2.0.0`
   - `version_code`: um número inteiro maior que o da versão atual no Play Console (ex: `10`)
5. Ao terminar (cerca de 3 minutos), baixe o arquivo `.aab` em **Artifacts** no rodapé da execução.

## 4. Como criar os 3 planos no Google Play Console
Depois de subir o `.aab` (em **Teste interno** ou **Produção**), a tela **Monetização → Produtos → Assinaturas** será destravada. Crie exatamente estes 3 IDs de produto:

| Plano | Limite no App | ID do Produto (Exato) | ID do Plano Base (Sugestão) |
| :--- | :---: | :--- | :--- |
| **Bronze** | 50 ativos | `swing_trade_bronze` | `mensal-bronze` |
| **Prata** | 150 ativos | `swing_trade_prata` | `mensal-prata` |
| **Ouro** | Todos (717+) | `swing_trade_ouro` | `mensal-ouro` |

Para cada assinatura:
1. Clique em **Criar assinatura** e digite o **ID do Produto** exatamente como na tabela acima.
2. Clique em **Adicionar plano base**, escolha **Renovação automática**, período **Mensal**, defina o preço (Brasil + EUA/Global) e clique em **Ativar**.
3. Adicione seu e-mail em **Configurações → Teste de licença** no Play Console para testar compras reais sem cobrança!
