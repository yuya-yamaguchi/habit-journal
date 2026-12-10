# 開発用のイメージ。アプリのコードは compose.yaml でマウントするので、ここでは gem だけ入れる
FROM ruby:3.4.13

WORKDIR /app

# Gemfile だけ先にコピーする。コードを変えても gem のインストールがキャッシュで再利用される
COPY Gemfile Gemfile.lock ./
RUN bundle install

EXPOSE 3000
# コンテナの外（ブラウザ・frontend）から届くように 0.0.0.0 で待ち受ける
CMD ["bin/rails", "server", "-b", "0.0.0.0"]
