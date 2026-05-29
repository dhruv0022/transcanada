CREATE EXTENSION IF NOT EXISTS postgis; 
 
DROP TABLE IF EXISTS tickets; 
DROP TABLE IF EXISTS station_codes; 
 
CREATE TABLE station_codes ( 
  id SERIAL PRIMARY KEY, 
  code VARCHAR(50) NOT NULL, 
  utility_type VARCHAR(50) NOT NULL 
); 
 
CREATE TABLE tickets ( 
  id SERIAL PRIMARY KEY, 
  ticket_no VARCHAR(50) NOT NULL, 
  status VARCHAR(50) NOT NULL, 
  priority VARCHAR(50) NOT NULL, 
  station_code_id INT REFERENCES station_codes(id), 
  pre_completed_at TIMESTAMP NULL, 
  office_clear_at TIMESTAMP NULL, 
  geom GEOMETRY(Point, 4326) NOT NULL 
); 
 
CREATE INDEX tickets_geom_idx ON tickets USING GIST (geom);