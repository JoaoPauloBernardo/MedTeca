# gitleaks, usado pelo job "segredos" do CI (seção 6.G.2). A imagem é a do
# próprio projeto gitleaks, fixada por digest. Fica num Dockerfile, e não
# dentro do workflow, para o Dependabot (ecossistema docker, pasta /docker)
# propor as atualizações.
FROM ghcr.io/gitleaks/gitleaks:v8.30.1@sha256:c00b6bd0aeb3071cbcb79009cb16a60dd9e0a7c60e2be9ab65d25e6bc8abbb7f
