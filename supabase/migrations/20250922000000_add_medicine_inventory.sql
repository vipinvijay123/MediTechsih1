-- Create medicine_inventory table
CREATE TABLE IF NOT EXISTS medicine_inventory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  quantity integer DEFAULT 0,
  price numeric(10, 2) DEFAULT 0.00,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE medicine_inventory ENABLE ROW LEVEL SECURITY;

-- Policies for medicine inventory
CREATE POLICY "Allow select for authenticated users"
  ON medicine_inventory
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow insert for authenticated users"
  ON medicine_inventory
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow update for authenticated users"
  ON medicine_inventory
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow delete for authenticated users"
  ON medicine_inventory
  FOR DELETE
  TO authenticated
  USING (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_medicine_inventory_name ON medicine_inventory(name);
CREATE INDEX IF NOT EXISTS idx_medicine_inventory_quantity ON medicine_inventory(quantity);
