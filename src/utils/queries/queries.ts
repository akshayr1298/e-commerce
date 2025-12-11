const queries = {
  userExist: `SELECT EXISTS (SELECT 1 FROM auth WHERE email = $1) AS user_exists`,
  createRole: `INSERT INTO roles (role) VALUES($1) RETURNING *`,
  insertUser: `
    WITH inserted AS (
      INSERT INTO auth (role_id, first_name, last_name, email, password, phone_no)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, email, role_id
    )
    SELECT i.id, i.email, r.role
    FROM inserted i
    JOIN roles r ON r.id = i.role_id;
  `,
  authlogin: `
  SELECT 
    a.id,
    a.email,
    a.password,
    a.is_active,
    r.role
  FROM auth a
  JOIN roles r ON a.role_id = r.id
  WHERE a.email = $1;
`,
  adminlogin: `
  SELECT 
    a.id,
    a.email,
    a.password,
    a.is_active,
    r.role
  FROM admin a
  JOIN roles r ON a.role_id = r.id
  WHERE a.email = $1;
`,
  addAddress: `INSERT INTO address 
(customer_id,address_type,receivers_name,receivers_phone,house_name,pin_code,street,state,country,description,is_default)
VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *
`,
  categoryExist: `SELECT EXISTS (SELECT 1 FROM categories WHERE name = $1) AS category_exist`,
  addCategories: `INSERT INTO categories (name,slug) VALUES ($1,$2) RETURNING *`,
  brandExist: `SELECT EXISTS (SELECT 1 FROM brands WHERE name = $1) AS brand_exist`,
  addBrands: `INSERT INTO brands (name,description) VALUES ($1,$2) RETURNING *`,
  getBrands: `SELECT id, name FROM brands WHERE name ILIKE $1;`,
  getCategores: `SELECT id, categories FROM brands WHERE name ILIKE $1;`,
};

export default queries;
