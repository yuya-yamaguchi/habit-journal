class Api::HealthController < ApplicationController
  # Rails の起動だけでなく、PostgreSQL まで届くことを確かめる
  def show
    ActiveRecord::Base.connection.select_value("SELECT 1")
    render json: { status: "ok", database: "connected" }
  rescue ActiveRecord::ActiveRecordError, PG::Error => e
    render json: { status: "error", database: "disconnected", message: e.message },
           status: :service_unavailable
  end
end
