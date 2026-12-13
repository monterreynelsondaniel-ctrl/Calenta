CREATE TABLE IF NOT EXISTS contact_stats (
  day TEXT NOT NULL,
  channel TEXT NOT NULL CHECK (channel IN ('whatsapp', 'phone')),
  clicks INTEGER NOT NULL CHECK (clicks > 0),
  PRIMARY KEY (day, channel)
);
