# frozen_string_literal: true

# Puma configuration file

# Workers (for clustered mode, requires more memory)
workers ENV.fetch('WEB_CONCURRENCY', 0)

# Threads per worker
max_threads_count = ENV.fetch('RAILS_MAX_THREADS', 5)
min_threads_count = ENV.fetch('RAILS_MIN_THREADS', max_threads_count)
threads min_threads_count, max_threads_count

# Preload app for Copy-on-Write memory savings
preload_app!

# Port to bind
port ENV.fetch('PORT', 3000)

# Environment
environment ENV.fetch('RAILS_ENV', 'development')

# PID and state files
pidfile ENV.fetch('PIDFILE', 'tmp/pids/server.pid')
state_path ENV.fetch('STATEFILE', 'tmp/pids/puma.state')

# Allow puma to be restarted by `bin/rails restart` command
plugin :tmp_restart

# Logging
stdout_redirect 'log/puma_stdout.log', 'log/puma_stderr.log', true if ENV['RAILS_ENV'] == 'production'

on_worker_boot do
  # Reconnect to MongoDB after fork
  Mongoid.reconnect
end
