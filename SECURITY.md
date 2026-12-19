# セキュリティ

## 報告のしかた

脆弱性を見つけたら、公開の issue には書かず、GitHub の [Security Advisories](https://github.com/novalumo/design-system/security/advisories/new) から非公開で報告してください。

再現の手順・影響する版・考えられる影響を書いてもらえると助かります。

## 対象

npm で公開している `@novalumo/*` の最新の版を対象にします。

## 公開の仕組み

パッケージは GitHub Actions から npm の Trusted Publishing（OIDC）で公開し、provenance を付けています。npm のページで、どのコミットからビルドされたかを確かめられます。
