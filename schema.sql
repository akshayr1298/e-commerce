
CREATE TYPE "Role" AS ENUM ('CUSTOMER','VENDOR'); --"SUPERADMIN", "ADMIN" 

CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    role "Role" NOT NULL DEFAULT 'CUSTOMER' 
);
CREATE TABLE auth (
    id SERIAL PRIMARY KEY,
    role_id INT NOT NULL,
    FOREIGN KEY (role_id) REFERENCES roles(id),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    phone_no VARCHAR(20) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TYPE "Address_Type" AS ENUM ('HOME','WORK');

CREATE TABLE address (
    id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL, 
    FOREIGN KEY (customer_id) REFERENCES auth(id),
    address_type "Address_Type" NOT NULL DEFAULT 'HOME', 
    receivers_name VARCHAR(100),
    receivers_phone VARCHAR(20),
    house_name VARCHAR(100) NOT NULL,
    pin_code INTEGER NOT NULL,
    street VARCHAR(100),
    state  VARCHAR(100),
    country VARCHAR(100),
    description TEXT,
    is_default BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE categories (
    id  SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    parent_id INT REFERENCES categories(id) ON DELETE SET NULL,
    slug VARCHAR(100) UNIQUE,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE brands (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    vendor_id INT REFERENCES auth(id),
    category_id INT REFERENCES categories(id),
    brand_id INT REFERENCES brands(id),
    title VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    avg_rating DECIMAL(2,1) DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE products_variants (
    id SERIAL PRIMARY KEY,
    product_id INT REFERENCES products(id),
    variant_name VARCHAR(100),
    additional_price DECIMAL(10,2) DEFAULT 0,
    stock INT DEFAULT 0
);

CREATE TABLE products_image (
    id SERIAL PRIMARY KEY,
    product_id INT REFERENCES products(id),
    image_url TEXT NOT NULL,
    is_primary BOOLEAN DEFAULT false,
);

CREATE TABLE carts (
    id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES auth(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE cart_items(
    id SERIAL PRIMARY KEY,
    cart_id INT REFERENCES carts(id),
    product_id INT REFERENCES products(id),
    variant_id INT REFERENCES products_variants(id),
    quantity INT DEFAULT 0,
    price DECIMAL(10,2),
);

CREATE TABLE permissions (
    permission_id SERIAL PRIMARY KEY,
    permission_name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT
);

-- INSERT INTO permissions (permission_name, description) VALUES
-- ('view_users', 'Can view all users'),
-- ('edit_users', 'Can edit user details'),
-- ('delete_users', 'Can delete users'),
-- ('approve_posts', 'Can approve submitted posts'),
-- ('add_product', 'Can add products');

CREATE TABLE admin (
    id SERIAL PRIMARY KEY,
    role_id INT NOT NULL,
    FOREIGN KEY (role_id) REFERENCES roles(id),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
-- INSERT INTO admin (role_id, first_name, last_name, email, password) VALUES(11,'Akshay','R Panicker','superadmin@mail.com','$2a$12$xUUKtC.xZX8TomRDqw7jUOyEfpn7d54EHwM/1BHQoaQaaQWW4rUGm');
